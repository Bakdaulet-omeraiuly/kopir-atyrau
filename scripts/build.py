"""Pipeline: vacancies + reviews + modules -> skills, dedup, coverage, priority -> site/data.js

Deterministic and transparent (no LLM): skill extraction uses the curated taxonomy in
data/skills.json; every evidence snippet is a verbatim line of the source text.
Usage: python3 -I scripts/build.py <project_dir>
"""
import json
import re
import sys
from pathlib import Path

PUBLIC_SECTOR = re.compile(r"школа|ясли|сад|больниц|КГУ|КГКП|КГП", re.I)
CUT_MARKERS = ("Регион", "Обучитесь новым навыкам", "Место работы")
PII = re.compile(r"[\w.+-]+@[\w-]+\.[\w.]+|\+?\d[\d ()-]{8,}\d")
GAP_FACTOR = {"gap": 1.0, "partial": 0.6, "covered": 0.1}
MENTOR_WEIGHT = 0.5
DUP_THRESHOLD = 0.8
SYNTH_CUTOFF = 20
WINDOW_DAYS = 180  # a vacancy counts while it was seen on Enbek within this many days of the latest collection


def rx(p: str) -> re.Pattern:
    return re.compile(p, re.I)


def rule_hit(rules: list[list[str]], text: str) -> bool:
    return any(all(rx(p).search(text) for p in rule) for rule in rules)


def clean_body(lines: list[str]) -> list[str]:
    out = []
    for l in lines:
        if l.startswith(CUT_MARKERS):
            break
        l = re.sub(r"\s+", " ", PII.sub("[…]", l.replace("&amp;", "&"))).strip(" ·•\t")
        l = re.sub(r"^\d+\.\s*", "", l)
        if l:
            out.append(l)
    return out


def shingles(text: str, k: int = 3) -> set:
    w = re.findall(r"\w+", text.lower())
    return {" ".join(w[i:i + k]) for i in range(max(1, len(w) - k + 1))}


def jaccard(a: set, b: set) -> float:
    return len(a & b) / max(1, len(a | b))


def main(project: Path) -> None:
    data = project / "data"
    raw = json.loads((project / "raw/enbek/vacancies_raw.json").read_text(encoding="utf-8"))
    specs = json.loads((data / "specialties.json").read_text(encoding="utf-8"))
    skills = json.loads((data / "skills.json").read_text(encoding="utf-8"))["skills"]
    mod_doc = json.loads((data / "modules.json").read_text(encoding="utf-8"))
    modules, programs = mod_doc["modules"], mod_doc.get("programs", [])
    reviews = json.loads((data / "reviews.json").read_text(encoding="utf-8"))["reviews"]
    videos_path = data / "videos.json"
    VIDEOS = json.loads(videos_path.read_text(encoding="utf-8"))["videos"] if videos_path.exists() else {}
    stats = json.loads((data / "stats.json").read_text(encoding="utf-8"))
    college = json.loads((data / "college_demo.json").read_text(encoding="utf-8"))
    ext_path = data / "stats_ext.json"
    stats_ext = json.loads(ext_path.read_text(encoding="utf-8")) if ext_path.exists() else {}
    for code, row in stats_ext.get("specialty_national", {}).items():
        stats["specialty_national"].setdefault(code, row)

    prof2spec = {p: s["id"] for s in specs for p in s["vacancy_professions"]}

    # 1. vacancies: assign specialty, filter sector, clean text
    vacancies, excluded = [], []
    from datetime import date as _d
    seen_of = lambda r: r.get("last_seen") or r["collected_at"]
    ref_day = max(seen_of(r) for r in raw)
    for r in raw:
        base = {
            "id": r["enbek_id"], "url": r["source_url"], "collected_at": r["collected_at"],
            "published": r.get("published"), "title": (r.get("title") or "").replace("&amp;", "&"),
            "profession": r.get("profession"), "employer": (r.get("employer") or "").replace("&amp;", "&"),
            "district": r.get("district"), "salary": r.get("salary"),
            "first_seen": r.get("first_seen") or r["collected_at"], "last_seen": seen_of(r),
        }
        if (_d.fromisoformat(ref_day) - _d.fromisoformat(seen_of(r))).days > WINDOW_DAYS:
            excluded.append({**base, "reason": "old"})
            continue
        spec = prof2spec.get(r.get("profession"))
        if not spec:
            excluded.append({**base, "reason": "not_specialty"})
            continue
        if PUBLIC_SECTOR.search(base["employer"]):
            excluded.append({**base, "reason": "not_oil_gas", "specialty": spec})
            continue
        body = clean_body(r.get("body_lines", []))
        vacancies.append({**base, "specialty": spec, "lines": body, "provenance": "real", "source": "enbek.kz"})

    # 1b. hh.kz postings (real, collected in browser) and synthetic demo postings
    hh_path = project / "raw/hh/hh_vacancies.json"
    if hh_path.exists():
        for r in json.loads(hh_path.read_text(encoding="utf-8")):
            vacancies.append({**r, "specialty": prof2spec[r["profession"]], "provenance": "real",
                              "lines": [re.sub(r"\s+", " ", l).strip() for l in r["lines"]]})
    # Synthetic demo postings exist only to reach the case minimum (20-30 postings) for a specialty;
    # once a specialty has SYNTH_CUTOFF real postings they are dropped from it.
    syn = json.loads((data / "vacancies_synthetic.json").read_text(encoding="utf-8"))["vacancies"]
    n_real = {sp["id"]: sum(v["specialty"] == sp["id"] for v in vacancies) for sp in specs}
    for r in syn:
        sp = r.get("specialty", "kipia")
        if n_real.get(sp, 0) >= SYNTH_CUTOFF:
            continue
        vacancies.append({**r, "url": None, "collected_at": None, "profession": None, "salary": None,
                          "specialty": sp, "provenance": "synthetic", "source": "demo"})

    # 2. dedup: same employer + near-identical text
    for v in vacancies:
        v["_sh"] = shingles(" ".join(l for l in v["lines"]))
        v["duplicate_of"] = None
        v["dup_similarity"] = None
    for i, v in enumerate(vacancies):
        for u in vacancies[:i]:
            if u["duplicate_of"] or u["employer"] != v["employer"]:
                continue
            sim = jaccard(u["_sh"], v["_sh"])
            if sim >= DUP_THRESHOLD:
                v["duplicate_of"], v["dup_similarity"] = u["id"], round(sim, 2)
                break
    for v in vacancies:
        del v["_sh"]

    # 3. skills: mentions in vacancies (own specialty only) and reviews
    out_skills = []
    for s in skills:
        excl = [rx(p) for p in s.get("exclude", [])]
        mentions = []
        for v in vacancies:
            if v["specialty"] != s["specialty"]:
                continue
            for ln in v["lines"]:
                if rule_hit(s["match"], ln) and not any(e.search(ln) for e in excl):
                    terms = sorted({mt.group(0).lower() for p in s["match"] for q in p for mt in rx(r"[\w-]*(?:" + q.replace("\\b", "") + r")[\w-]*").finditer(ln)})
                    mentions.append({"vacancy": v["id"], "employer": v["employer"], "text": ln, "terms": terms,
                                     "provenance": v["provenance"], "duplicate": v["duplicate_of"] is not None})
        rev = []
        for r in reviews:
            if r["specialty"] != s["specialty"]:
                continue
            for sent in re.split(r"(?<=[.!?])\s+", r["text"]):
                if rule_hit(s["match"], sent) and not any(e.search(sent) for e in excl):
                    rev.append({"review": r["id"], "org": r["mentor_org"], "text": sent})
        uniq_vac = sorted({m["vacancy"] for m in mentions if not m["duplicate"]})
        dup_vac = sorted({m["vacancy"] for m in mentions if m["duplicate"]})
        employers = sorted({m["employer"] for m in mentions if not m["duplicate"]})
        emp_real = sorted({m["employer"] for m in mentions if not m["duplicate"] and m["provenance"] == "real"})
        term_count: dict = {}
        for m in mentions:
            for tm in m["terms"]:
                term_count[tm] = term_count.get(tm, 0) + 1
        terms = [t for t, _ in sorted(term_count.items(), key=lambda kv: -kv[1])]
        variants = sorted({m["text"].rstrip(";. ") for m in mentions} | {m["text"].rstrip(";. ") for m in rev}, key=len)

        # 4. coverage against learning outcomes of the specialty's modules
        cov, rel = [], []
        for m in modules:
            if m["specialty"] != s["specialty"]:
                continue
            for o in m["outcomes"]:
                if rule_hit(s.get("cover", []), o["ru"]):
                    cov.append({"module": m["id"], "outcome": o["id"]})
                elif rule_hit(s.get("related", []), o["ru"]):
                    rel.append({"module": m["id"], "outcome": o["id"]})
        status = "covered" if cov else ("partial" if rel else "gap")

        n_rev = len({x["review"] for x in rev})
        demand = len(employers) + MENTOR_WEIGHT * n_rev
        priority = round(demand * GAP_FACTOR[status], 2)

        target = None
        prop = s.get("proposal")
        if status != "covered" and prop:
            target = prop.get("module_hint")
            if not target and rel:
                target = max({r["module"] for r in rel}, key=lambda mid: sum(r["module"] == mid for r in rel))
        out_skills.append({
            "id": s["id"], "specialty": s["specialty"], "name": s["name"], "short": s.get("short", s["name"]),
            "employers": employers, "n_employers": len(employers), "employers_real": emp_real, "n_employers_real": len(emp_real), "terms": terms[:16],
            "vacancies": uniq_vac, "duplicate_vacancies": dup_vac,
            "mentions": mentions, "review_mentions": rev, "n_reviews": n_rev,
            "variants": variants[:12], "highlight": [p for rule in s["match"] for p in rule], "coverage": {"status": status, "covered_by": cov, "related": rel},
            "demand": demand, "priority": priority, "target_module": target,
            "proposal": prop if status != "covered" else None,
            "rules": {"cover": s.get("cover", []), "related": s.get("related", [])},
            "videos": VIDEOS.get(s["id"], []),
        })

    for sp in {s["specialty"] for s in out_skills}:
        ranked = sorted([s for s in out_skills if s["specialty"] == sp], key=lambda s: (-s["priority"], -s["n_employers"]))
        for i, s in enumerate(ranked, 1):
            s["rank"] = i

    site = {
        "generated": max(v["collected_at"] for v in vacancies if v["collected_at"]),
        "region": {"kk": "Атырау облысы", "ru": "Атырауская область"},
        "specialties": specs, "modules": modules, "programs": programs, "reviews": reviews, "stats_ext": stats_ext,
        "vacancies": vacancies, "excluded": excluded, "skills": out_skills, "stats": stats, "college_demo": college,
        "sources": json.loads((data / "sources.json").read_text(encoding="utf-8")) if (data / "sources.json").exists() else [],
        "updates": json.loads((data / "updates.json").read_text(encoding="utf-8")) if (data / "updates.json").exists() else [],
        "method": {"window_days": WINDOW_DAYS, "gap_factor": GAP_FACTOR, "mentor_weight": MENTOR_WEIGHT, "dup_threshold": DUP_THRESHOLD, "synth_cutoff": SYNTH_CUTOFF},
    }
    out = project / "site" / "data.js"
    out.parent.mkdir(exist_ok=True)
    out.write_text("window.APP_DATA = " + json.dumps(site, ensure_ascii=False) + ";\n", encoding="utf-8")

    for sp in [x["id"] for x in specs]:
        vs = [v for v in vacancies if v["specialty"] == sp]
        print(f"[{sp}] vacancies={len(vs)} real={sum(v['provenance']=='real' for v in vs)} unique={sum(v['duplicate_of'] is None for v in vs)} "
              f"employers={len({v['employer'] for v in vs})}")
        for s in sorted([s for s in out_skills if s["specialty"] == sp], key=lambda s: s["rank"]):
            print(f"  #{s['rank']} {s['priority']:>5} {s['coverage']['status']:8} emp={s['n_employers']}(real {s['n_employers_real']}) rev={s['n_reviews']} "
                  f"target={s['target_module']} {s['name']['ru']}")
    print("excluded:", len(excluded), "dups:", [(v["id"], v["duplicate_of"], v["dup_similarity"]) for v in vacancies if v["duplicate_of"]])


if __name__ == "__main__":
    main(Path(sys.argv[1]))

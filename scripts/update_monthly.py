"""Monthly data update: Enbek vacancies, video availability, rebuild, change log.

Usage: python3 -I scripts/update_monthly.py <project_dir> [--no-scrape]
Runs in GitHub Actions on the 1st of every month (.github/workflows/monthly.yml).
Writes data/updates.json: one entry per run with counts and what changed since the previous run.
"""
import json
import subprocess
import sys
import urllib.parse
import urllib.request
from datetime import date
from pathlib import Path


def run(*args: str) -> None:
    subprocess.run([sys.executable, "-I", *args], check=True)


def site_data(project: Path) -> dict:
    t = (project / "site" / "data.js").read_text(encoding="utf-8")
    return json.loads(t[t.index("=") + 1:].rstrip().rstrip(";"))


def check_videos(project: Path) -> dict:
    """Ask YouTube oEmbed whether each video still exists; drop the ones that are gone."""
    p = project / "data" / "videos.json"
    doc = json.loads(p.read_text(encoding="utf-8"))
    ok, gone = 0, []
    for sid, vids in doc["videos"].items():
        keep = []
        for v in vids:
            url = "https://www.youtube.com/oembed?" + urllib.parse.urlencode({"url": f"https://www.youtube.com/watch?v={v['id']}", "format": "json"})
            try:
                with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": "kopir-monthly-check"}), timeout=20) as r:
                    alive = r.status == 200
            except Exception as e:  # 401/403/404 = removed or embedding disabled
                alive = not (hasattr(e, "code") and e.code in (401, 403, 404))
            if alive:
                ok += 1
                keep.append(v)
            else:
                gone.append(v["id"])
        doc["videos"][sid] = keep
    if gone:
        p.write_text(json.dumps(doc, ensure_ascii=False, indent=1), encoding="utf-8")
    return {"ok": ok, "removed": gone}


def snapshot(d: dict, day: str, videos: dict | None) -> dict:
    real = [v for v in d["vacancies"] if v["provenance"] == "real" and v.get("source") == "enbek.kz"]
    per = {}
    for sp in d["specialties"]:
        vs = [v for v in d["vacancies"] if v["specialty"] == sp["id"]]
        sk = sorted([s for s in d["skills"] if s["specialty"] == sp["id"]], key=lambda s: s["rank"])
        per[sp["id"]] = {
            "vacancies": len(vs), "real": sum(v["provenance"] == "real" for v in vs),
            "gaps": sum(s["coverage"]["status"] != "covered" for s in sk),
            "top": [[s["id"], s["n_employers"], s["coverage"]["status"]] for s in sk[:3]],
        }
    snap = {"date": day, "enbek_found": sum(v.get("last_seen") == day for v in real),
            "enbek_counted": len(real), "ids": sorted(v["id"] for v in real), "per_spec": per}
    if videos is not None:
        snap["videos"] = videos
    return snap


def main(project: Path, scrape: bool) -> None:
    day = date.today().isoformat()
    videos = None
    if scrape:
        run(str(project / "scripts/scrape_enbek.py"), str(project), "60")
        videos = check_videos(project)
    run(str(project / "scripts/build.py"), str(project))
    d = site_data(project)
    if not scrape:
        day = d["generated"]
    hist_p = project / "data" / "updates.json"
    hist = json.loads(hist_p.read_text(encoding="utf-8")) if hist_p.exists() else []
    hist = [h for h in hist if h["date"] != day]
    snap = snapshot(d, day, videos)
    prev = hist[-1] if hist else None
    if prev:
        a, b = set(prev["ids"]), set(snap["ids"])
        snap["new"], snap["gone"] = len(b - a), len(a - b)
        snap["changes"] = {sp: {"vacancies": snap["per_spec"][sp]["vacancies"] - prev["per_spec"].get(sp, {}).get("vacancies", 0),
                                "gaps": snap["per_spec"][sp]["gaps"] - prev["per_spec"].get(sp, {}).get("gaps", 0)}
                           for sp in snap["per_spec"]}
    hist.append(snap)
    hist_p.write_text(json.dumps(hist, ensure_ascii=False, indent=1), encoding="utf-8")
    run(str(project / "scripts/build.py"), str(project))  # put the change log into site/data.js
    print(json.dumps({k: v for k, v in snap.items() if k != "ids"}, ensure_ascii=False)[:600])


if __name__ == "__main__":
    main(Path(sys.argv[1]), "--no-scrape" not in sys.argv)

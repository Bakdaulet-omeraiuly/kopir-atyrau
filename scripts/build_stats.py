"""Official statistics for the site: stat.gov.kz TVET workbook 2025-2026 + graduates time series
(open data 3.1.c) + Atyrau rows of the TVET program registry (talap.edu.kz).
Writes data/stats_ext.json. Usage: python3 -I scripts/build_stats.py <project_dir>
"""
import csv
import json
import re
import sys
from collections import defaultdict
from pathlib import Path

import openpyxl

CODES = ["07140100", "07130100", "07240900", "07110500", "07240700"]
ATYRAU_DISTRICTS = ["АТЫРАУ Г.А.", "ЖЫЛЫОЙСКИЙ РАЙОН", "ИНДЕРСКИЙ РАЙОН", "ИСАТАЙСКИЙ РАЙОН", "КЗЫЛКОГИНСКИЙ РАЙОН",
                    "КУРМАНГАЗИНСКИЙ РАЙОН", "МАКАТСКИЙ РАЙОН", "МАХАМБЕТСКИЙ РАЙОН"]


def num(v):
    if v in (None, "-", "", "…", "x"):
        return None
    if isinstance(v, (int, float)):
        return v
    v = str(v).replace("\xa0", "").replace(" ", "").replace(",", ".")
    try:
        return float(v) if "." in v else int(v)
    except ValueError:
        return None


def rows(ws):
    return [[c for c in r] for r in ws.iter_rows(values_only=True)]


def region_table(ws, keys):
    out = {}
    for r in rows(ws):
        cells = [c for c in r if c not in (None, "")]
        if not cells or not isinstance(cells[0], str):
            continue
        name = cells[0].strip()
        vals = [num(c) for c in cells[1:]]
        if len(vals) >= len(keys) and all(v is not None for v in vals[:2]) and not re.match(r"^\d", name):
            out[name] = dict(zip(keys, vals[:len(keys)]))
    return out


def main(project: Path) -> None:
    wb = openpyxl.load_workbook(project / "raw/stat/tipo_2025_2026.xlsx", read_only=True, data_only=True)
    emp = region_table(wb["14"], ["graduates", "continued", "continued_university", "continued_college", "employed", "employed_fulltime"])
    exam = region_table(wb["13"], ["admitted_to_exam", "honours", "general_secondary", "qualification", "above", "below", "set"])
    regions = []
    for name, e in emp.items():
        if name == "Республика Казахстан":
            continue
        x = exam.get(name, {})
        regions.append({"name": name, **e, "employment_rate": round(100 * e["employed"] / e["graduates"], 1),
                        "continued_rate": round(100 * e["continued"] / e["graduates"], 1),
                        "honours": x.get("honours"), "honours_rate": round(100 * x["honours"] / e["graduates"], 1) if x.get("honours") else None})
    regions.sort(key=lambda r: -r["employment_rate"])

    spec = {}
    for r in rows(wb["3"]):
        cells = [c for c in r if c not in (None, "")]
        if cells and isinstance(cells[0], str) and cells[0][:8] in CODES:
            v = [num(c) for c in cells[1:7]]
            spec[cells[0][:8]] = {"name": cells[0][9:].strip(), "admitted": v[0], "enrolled": v[2], "graduated": v[4]}

    trend = defaultdict(dict)
    with open(project / "raw/stat/tipo_graduates_timeseries.csv", encoding="utf-8") as f:
        for r in csv.DictReader(f, delimiter="\t"):
            k = r["КАТО(по каталогу)"]
            if r["СП"] != "Всего" or (k != "АТЫРАУСКАЯ ОБЛАСТЬ" and k not in ATYRAU_DISTRICTS and k != "РЕСПУБЛИКА КАЗАХСТАН"):
                continue
            trend[k][r["PERIOD"][:4]] = num(r["VAL"])

    reg = {}
    for fn in ("atyrau_map.json", "atyrau_26.json"):
        for r in json.loads((project / "raw/registry" / fn).read_text(encoding="utf-8")):
            if "тырау" not in r[0] or r[3][:8] not in CODES:
                continue
            code = r[3][:8]
            org = re.sub(r'\s+', " ", r[1]).strip()
            d = reg.setdefault(code, {})
            q = d.setdefault(org, {"langs": set(), "qualifications": set()})
            q["langs"].add(r[2])
            for qq in re.findall(r"\d[A-Z]\d{8}\s[^,]+", r[4]):
                q["qualifications"].add(qq.strip())
    registry = {}
    for code, orgs in reg.items():
        registry[code] = [{"org": o, "langs": sorted(v["langs"]), "qualifications": sorted(v["qualifications"])} for o, v in sorted(orgs.items())]

    out = {
        "source_workbook": "https://stat.gov.kz/api/iblock/element/471200/file/ru/",
        "source_timeseries": "https://stat.gov.kz/ru/open-data/stat-edu-science-inno/474257/",
        "source_registry": "https://map.talap.edu.kz/requests",
        "regions": regions, "specialty_national": spec,
        "graduates_trend": {k: dict(sorted(v.items())) for k, v in trend.items()},
        "registry_atyrau": registry,
    }
    (project / "data/stats_ext.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("regions", len(regions), "atyrau rank", [i for i, r in enumerate(regions, 1) if "Атырау" in r["name"]])
    print("spec", {k: (v["graduated"], v["enrolled"]) for k, v in spec.items()})
    print("trend", dict(trend["АТЫРАУСКАЯ ОБЛАСТЬ"]))
    print("registry", {k: len(v) for k, v in registry.items()})


if __name__ == "__main__":
    main(Path(sys.argv[1]))

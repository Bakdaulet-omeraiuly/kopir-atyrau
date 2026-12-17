"""Dump build.py's rule decisions for every (skill rule set x text) so tests/parity.js can compare."""
import json
import sys
from pathlib import Path

root = Path(sys.argv[1])
sys.path.insert(0, str(root / "scripts"))
from build import rule_hit  # noqa: E402

skills = json.loads((root / "data/skills.json").read_text(encoding="utf-8"))["skills"]
mods = json.loads((root / "data/modules.json").read_text(encoding="utf-8"))["modules"]
texts = [o[k] for m in mods for o in m["outcomes"] for k in ("ru", "kk")]
vac = json.loads((root / "raw/enbek/vacancies_raw.json").read_text(encoding="utf-8"))
texts += [l for v in vac for l in v.get("body_lines", [])][:6000]
texts += ["ПЛК-программирование", "контроллер_x", "HART-коммуникатор", "4–20 мА", "Ағылшын тілі B1", "рсу", "ЁЛКА"]
cases = []
for s in skills:
    for kind in ("match", "exclude", "cover", "related"):
        rules = s.get(kind) or []
        if not rules:
            continue
        if kind == "exclude":  # flat list: any pattern vetoes (build.py line ~110)
            rules = [[p] for p in rules]
        hits = [i for i, t in enumerate(texts) if rule_hit(rules, t)]
        cases.append({"skill": s["id"], "kind": kind, "rules": rules, "hits": hits})
json.dump({"texts": texts, "cases": cases}, sys.stdout, ensure_ascii=False)

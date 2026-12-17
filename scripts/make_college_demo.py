"""Generate a SYNTHETIC demo dataset of college-internal data (grades per module, graduate outcomes).

Real colleges keep this data internally; the site lets them upload their own CSV.
The demo is seeded (reproducible) and clearly labelled synthetic in the UI.
Usage: python3 -I scripts/make_college_demo.py <project_dir>
"""
import json
import random
import sys
from pathlib import Path

SEED = 42
# specialty: (cohort size, mean score per professional module in program order, outcome probabilities)
# The means are invented for the demo; a college uploads its own grades CSV instead.
COHORTS = {
    "kipia": (24, [80, 75, 63, 70, 84, 77, 68], {"specialty": 0.38, "other": 0.25, "study": 0.21, "unemployed": 0.16}),
    "electro": (20, [74, 81, 69, 72], {"specialty": 0.45, "other": 0.25, "study": 0.15, "unemployed": 0.15}),
    "refining": (18, [78, 72, 75, 66, 80, 71, 74], {"specialty": 0.41, "other": 0.24, "study": 0.20, "unemployed": 0.15}),
    "production": (22, [76, 71, 74, 64, 85], {"specialty": 0.47, "other": 0.22, "study": 0.16, "unemployed": 0.15}),
    "drilling": (14, [73, 68, 70, 82], {"specialty": 0.50, "other": 0.21, "study": 0.14, "unemployed": 0.15}),
}
PREFIX = {"kipia": "KI", "electro": "EL", "refining": "RF", "production": "PR", "drilling": "DR"}


def main(project: Path) -> None:
    rnd = random.Random(SEED)
    all_mods = json.loads((project / "data/modules.json").read_text(encoding="utf-8"))["modules"]
    students, grades = [], []
    for spec, (n, means, probs) in COHORTS.items():
        prof = [m["id"] for m in all_mods if m["specialty"] == spec and not m.get("general")]
        assert len(prof) == len(means), (spec, prof)
        mods = {m: (mu, 10) for m, mu in zip(prof, means)}
        statuses = list(probs)
        weights = list(probs.values())
        for i in range(1, n + 1):
            sid = f"{PREFIX[spec]}-{i:02d}"
            students.append({"student": sid, "specialty": spec, "year": 2026,
                             "status": rnd.choices(statuses, weights)[0]})
            for m, (mu, sd) in mods.items():
                grades.append({"student": sid, "module": m, "score": max(30, min(100, round(rnd.gauss(mu, sd))))})
    out = {"_provenance": "synthetic", "seed": SEED, "students": students, "grades": grades}
    (project / "data" / "college_demo.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(students), "students,", len(grades), "grades")


if __name__ == "__main__":
    main(Path(sys.argv[1]))

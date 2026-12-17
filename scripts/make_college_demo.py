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
COHORTS = {
    # specialty: (n_students, {module: (mean, sd)}, outcome probabilities)
    "kipia": (24, {"KIP-M1": (79, 9), "KIP-M2": (74, 10), "KIP-M3": (62, 12), "KIP-M4": (70, 10), "KIP-M5": (86, 6)},
              {"specialty": 0.38, "other": 0.25, "study": 0.21, "unemployed": 0.16}),
    "electro": (20, {"EL-M1": (73, 10), "EL-M2": (69, 11), "EL-M3": (84, 7)},
                {"specialty": 0.45, "other": 0.25, "study": 0.15, "unemployed": 0.15}),
}


def main(project: Path) -> None:
    rnd = random.Random(SEED)
    students, grades = [], []
    for spec, (n, mods, probs) in COHORTS.items():
        statuses = list(probs)
        weights = list(probs.values())
        for i in range(1, n + 1):
            sid = f"{spec[:2].upper()}-{i:02d}"
            students.append({"student": sid, "specialty": spec, "year": 2026,
                             "status": rnd.choices(statuses, weights)[0]})
            for m, (mu, sd) in mods.items():
                grades.append({"student": sid, "module": m, "score": max(30, min(100, round(rnd.gauss(mu, sd))))})
    out = {"_provenance": "synthetic", "seed": SEED, "students": students, "grades": grades}
    (project / "data" / "college_demo.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(len(students), "students,", len(grades), "grades")


if __name__ == "__main__":
    main(Path(sys.argv[1]))

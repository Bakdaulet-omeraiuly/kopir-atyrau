"""Extract professional modules (ПМ) and learning outcomes (РО) from a TVET registry PDF export.

The registry ("Реестр образовательных программ ТиППО", talap.edu.kz) prints programs as a fixed
table: module | description | learning outcomes | credits | hours | competence | control.
pypdf flattens the columns, so we take the outcomes ("РО k.j ...") which are full-width lines,
and the "credits hours" pair that closes each module. Module names are curated by hand in
data/modules.json because the narrow name column breaks words without hyphens.
Usage: python3 -I scripts/extract_op.py <pdf> [--prefix ПМ]
"""
import json
import re
import sys

from pypdf import PdfReader

HEADER = re.compile(r"^(№|Модульдер|\(пәндер\)|Модульдердің|Оқыту нәтижелері|Кредит|саны|Сағат|Құзырет|индексі|Қорытынды|бақылау|нысаны|Модули|\(дисципл|ины\)|Краткое описание|модулей \(дисц|Количест|во|кредитов|по|модулю|\(дисцип|лине\)|ине\)|Количес|тво|часов по|Индекс|компете|нции|Форма|итогового|контроля)$")
CREDIT = re.compile(r"^(?:\d+\s+)?(\d{1,2})\s+(\d{2,4})\s+[КҚK]\s*\d")


def text_of(pdf: str) -> list[str]:
    r = PdfReader(pdf)
    lines = []
    for p in r.pages:
        lines += [l.rstrip() for l in (p.extract_text() or "").split("\n")]
    return lines


def join(parts: list[str]) -> str:
    s = ""
    for p in parts:
        p = p.strip()
        if not p:
            continue
        if s.endswith("-") and p[:1].islower():
            s += p
        else:
            s += (" " if s else "") + p
    return re.sub(r"\s+", " ", s).strip()


def main(pdf: str, prefix: str = "(?:ПМ|КМ)") -> None:
    lines = text_of(pdf)
    start = next(i for i, l in enumerate(lines) if re.match(rf"^(?:\d+\s+)?{prefix}\s*1\.", l))
    mods, cur, ro, buf = [], None, None, []

    def close_ro():
        nonlocal ro, buf
        if ro is not None and cur is not None:
            cur["outcomes"].append({"id": ro, "ru": join(buf)})
        ro, buf = None, []

    for l in lines[start:]:
        m = re.match(rf"^(?:\d+\s+)?{prefix}\s*(\d+)\.", l)
        if m:
            close_ro()
            cur = {"n": int(m.group(1)), "outcomes": [], "credits": None, "hours": None}
            mods.append(cur)
            continue
        m = re.match(r"^(?:РО|ОН)\s*(\d+)\.(\d+)\.?\s*(.*)$", l)
        if m:
            close_ro()
            ro, buf = f"{m.group(1)}.{m.group(2)}", [m.group(3)]
            continue
        c = CREDIT.match(l)
        if c and cur is not None:
            close_ro()
            if cur["credits"] is None:
                cur["credits"], cur["hours"] = int(c.group(1)), int(c.group(2))
            continue
        if HEADER.match(l.strip()):
            close_ro()
            continue
        if ro is not None:
            buf.append(l)
    close_ro()
    print(json.dumps(mods, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main(sys.argv[1], *([sys.argv[sys.argv.index("--prefix") + 1]] if "--prefix" in sys.argv else []))

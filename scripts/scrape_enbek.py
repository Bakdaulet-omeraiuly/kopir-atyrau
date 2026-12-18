"""Collect Atyrau-region automation / KIPiA vacancies from Enbek.kz (public pages).

Polite: 1 s delay between requests, small volume, stores raw HTML + parsed JSON.
Usage: python3 -I scripts/scrape_enbek.py <project_dir>
"""
import json
import re
import subprocess
import sys
import time
import urllib.parse
from datetime import date
from pathlib import Path

from bs4 import BeautifulSoup

BASE = "https://www.enbek.kz"
REGION_ATYRAU = "23"
QUERIES = [
    # automation / KIPiA (07140100)
    "КИП", "автомати", "АСУ", "приборист", "наладчик", "контроллер", "электроник", "телемеханик", "SCADA",
    "instrument", "сигнализац", "метролог", "мехатрон", "оператор пульта",
    # electrical (07130100)
    "релейн", "электрослесар", "электромонтер", "электрик", "электромонтажник",
    # oil & gas production (07240900)
    "оператор по добыче", "оператор обезвоживающей", "оператор по исследованию скважин", "оператор по подземному ремонту",
    "оператор товарный", "оператор по подготовке скважин", "машинист технологических насосов", "технолог",
    # refining (07110500)
    "оператор технологических установок", "аппаратчик", "лаборант химического", "оператор нефтепродуктоперекачивающей",
    # drilling (07240700)
    "бурильщик", "помощник бурильщика", "буровой мастер", "машинист буровой", "капитального ремонта скважин",
]
MAX_PAGES = 15


def get(url: str) -> str:
    time.sleep(1.0)
    r = subprocess.run(["curl", "-s", "-A", "Mozilla/5.0 (college-skills-proto)", url],
                       capture_output=True, check=True)
    return r.stdout.decode("utf-8", "replace")


def search_links(q: str) -> list[str]:
    links: list[str] = []
    for page in range(1, MAX_PAGES + 1):
        url = f"{BASE}/ru/search/vacancy?" + urllib.parse.urlencode(
            {"prof": q, "region_id": REGION_ATYRAU, "page": page})
        html = get(url)
        found = sorted(set(re.findall(r'/ru/vacancy/[^"?#\s]+', html)))
        new = [l for l in found if l not in links]
        if not new:
            break
        links += new
    return links


LABELS = ["Тип занятости", "График работы", "Условия труда", "Стажировка", "Опыт работы",
          "Образование", "Рабочих мест"]
SECTIONS = ["Обязанности", "Профессиональные навыки", "Личные качества",
            "Дополнительные требования", "Требования", "Условия", "Социальный пакет",
            "Знание языков", "Дополнительная информация"]


def parse(html: str, url: str) -> dict:
    soup = BeautifulSoup(html, "html.parser")
    for t in soup(["script", "style", "header", "footer", "nav"]):
        t.decompose()
    main = soup.find("main") or soup.body
    lines = [l.strip() for l in main.get_text("\n").split("\n") if l.strip()]
    text = "\n".join(lines)
    rec: dict = {"source_url": url, "collected_at": date.today().isoformat(), "raw_lines": lines}
    m = re.search(r"Вакансия опубликована (\d{2}\.\d{2}\.\d{4})", text)
    rec["published"] = m.group(1) if m else None
    # breadcrumb: Главная / Поиск вакансий / <district> / <profession> / <employer>
    try:
        i = lines.index("Поиск вакансий")
        rec["district"], rec["profession"], rec["employer"] = lines[i + 1], lines[i + 2], lines[i + 3]
    except (ValueError, IndexError):
        pass
    try:
        j = next(k for k, l in enumerate(lines) if l.startswith("Вакансия опубликована"))
        rec["salary"] = lines[j + 2]
        rec["title"] = lines[j + 3]
        rec["industry"] = lines[j + 4]
    except (StopIteration, IndexError):
        pass
    # body: from "Информация о вакансии" until a trailing marker
    try:
        s = lines.index("Информация о вакансии")
        end_markers = ("Откликнуться", "Похожие вакансии", "Адрес", "Контакты", "Пожаловаться")
        e = next((k for k in range(s + 1, len(lines)) if lines[k].startswith(end_markers)), len(lines))
        rec["body_lines"] = lines[s + 1:e]
    except ValueError:
        rec["body_lines"] = []
    return rec


def main(project: Path, refetch_days: int = 0) -> None:
    """Search Enbek again and merge with what was collected before.

    A vacancy found now gets last_seen = today; one found earlier but not now keeps its old
    last_seen (it was closed or removed). build.py keeps vacancies seen within its window.
    Page caches older than refetch_days are downloaded again (0 = keep the cache).
    """
    raw = project / "raw" / "enbek"
    raw.mkdir(parents=True, exist_ok=True)
    out_path = raw / "vacancies_raw.json"
    prev = {r["enbek_id"]: r for r in json.loads(out_path.read_text(encoding="utf-8"))} if out_path.exists() else {}
    today = date.today().isoformat()
    link_q: dict[str, list[str]] = {}
    for q in QUERIES:
        for l in search_links(q):
            link_q.setdefault(l, []).append(q)
        print(q, "->", len(link_q), file=sys.stderr)
    seen = {}
    for path, qs in link_q.items():
        vid = path.rsplit("~", 1)[-1]
        f = raw / f"{vid}.html"
        stale = refetch_days and f.exists() and (time.time() - f.stat().st_mtime) > refetch_days * 86400
        if not f.exists() or stale:
            f.write_text(get(BASE + path), encoding="utf-8")
        rec = parse(f.read_text(encoding="utf-8"), BASE + path)
        rec.pop("raw_lines", None)  # full page text (with HR contacts) is not kept; body_lines is enough
        rec["enbek_id"] = vid
        rec["matched_queries"] = qs
        old = prev.get(vid, {})
        rec["first_seen"] = old.get("first_seen") or old.get("collected_at") or today
        rec["last_seen"] = rec["collected_at"] = today
        seen[vid] = rec
    for vid, old in prev.items():
        if vid not in seen:
            old.pop("raw_lines", None)
            old.setdefault("first_seen", old.get("collected_at"))
            old.setdefault("last_seen", old.get("collected_at"))
            seen[vid] = old
    out = sorted(seen.values(), key=lambda r: r["enbek_id"])
    out_path.write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print("saved", len(out), "found now", len(link_q), file=sys.stderr)


if __name__ == "__main__":
    main(Path(sys.argv[1]), int(sys.argv[2]) if len(sys.argv) > 2 else 0)

"""Build data/modules.json: real registered programs where a published copy exists, labelled
synthetic examples otherwise.

Real programs are registry exports ("Реестр образовательных программ ТиППО") that colleges
publish on their own sites. Atyrau colleges' programs are registered (see raw/registry) but the
public registry card does not show modules, so for now the module content comes from other
Kazakhstan colleges' registered programs of the same specialty. This is stated on the site.
Usage: python3 -I scripts/make_modules.py <project_dir>
"""
import json
import subprocess
import sys
from pathlib import Path

REAL = [
    {"specialty": "kipia", "prefix": "KIP", "ru": "ukpk_07140100.pdf", "kk": "ukpk_07140100_kz.pdf",
     "college": {"kk": "Шымкент қ., «Политехникалық колледжі» МКҚК", "ru": "г. Шымкент, ГККП «Политехнический колледж»"},
     "reg_no": "тізілімге тіркелген, 2025", "url": "https://ukpk.kz/wp-content/uploads/2025/10/07140100-Автоматизация-и-управление-технологическими-процессами.pdf",
     "names": [
         ("Бақылау-өлшеу аспаптары мен механизмдерін жөндеу және монтаждау бойынша слесарлық-құрастыру жұмыстарын орындау", "Выполнение слесарно-сборочных работ по ремонту и монтажу контрольно-измерительных приборов и механизмов"),
         ("Автоматика аспаптары мен құралдарын пайдалану және оларға техникалық қызмет көрсету", "Эксплуатация и техническое обслуживание приборов и средств автоматики"),
         ("Бақылау-өлшеу аспаптары мен автоматика жүйелерін құрастыру, жөндеу және реттеу", "Сборка, ремонт и регулировка контрольно-измерительных приборов и систем автоматики"),
         ("Бақылау және өлшеудің электрондық аспаптарын іске қосу-баптау", "Пуско-наладка электронных приборов контроля и измерения"),
         ("Еңбекті қорғауды сақтай отырып технологиялық процестерді автоматтандыру", "Осуществление автоматизации технологических процессов с соблюдением охраны труда"),
         ("БӨАжА-ға техникалық қызмет көрсету мен жөндеу жұмыстарын жоспарлау және ұйымдастыру", "Планирование и организация работ по техническому обслуживанию и ремонту КИПиА"),
         ("Технологиялық процестердің қарапайым автоматтандыру жүйелерін әзірлеу және модельдеу", "Разработка и моделирование несложных систем автоматизации технологических процессов"),
     ],
     "fix": {"ru": {"4.3": "Проводить наладку электронных приборов в процессе эксплуатации систем автоматизации."},
             "kk": {"6.3": "Технологиялық процестерді автоматтандыру бойынша техникалық-экономикалық негіздемелерді жүзеге асыру."}}},
    {"specialty": "refining", "prefix": "REF", "ru": "ukpk_07110500.pdf", "kk": "ukpk_07110500_kz.pdf",
     "college": {"kk": "Шымкент қ., «Политехникалық колледжі» МКҚК (әзірлеуші-серіктес: «ПетроҚазақстан Ойл Продактс» ЖШС)", "ru": "г. Шымкент, ГККП «Политехнический колледж» (партнёр-разработчик: ТОО «ПетроКазахстан Ойл Продактс»)"},
     "reg_no": "071105-002-2625-24", "url": "https://ukpk.kz/wp-content/uploads/2025/10/07110500-Технология-переработки-нефти-и-газа.pdf",
     "names": [
         ("Мұнай, мұнай өнімдерін қайта өңдеу қондырғыларындағы технологиялық жабдық жұмысының сақталуын бақылау", "Контроль соблюдения работ технологического оборудования на установках по переработке нефти, нефтепродуктов"),
         ("Мұнай, мұнай өнімдерін қайта өңдеу қондырғыларындағы технологиялық жабдықтың ақаусыздығы мен жұмысқа қабілеттілігін бақылау", "Контроль исправности и работоспособности технологического оборудования на установках по переработке нефти, нефтепродуктов"),
         ("Мұнай, мұнай өнімдерін қайта өңдеу қондырғыларындағы технологиялық жабдықтың жұмысқа қабілеттілігін бақылау", "Контроль работоспособности технологического оборудования на установках по переработке нефти, нефтепродуктов"),
         ("Мұнай, мұнай өнімдері мен газды қайта өңдеу қондырғыларындағы технологиялық жабдықтың жұмысын бақылау", "Осуществление наблюдения за работой технологического оборудования на установках по переработке нефти, нефтепродуктов и газа"),
         ("Өнім өндірісінің технологиялық жабдығының ақаусыз жұмысын қамтамасыз ету", "Обеспечение исправной работы технологического оборудования производства продукции"),
         ("Мұнай, мұнай өнімдері мен газды өңдеу процестерін реттеу", "Регулирование процессов разработки нефти, нефтепродуктов и газа"),
         ("Мұнай, мұнай өнімдері мен газды қайта өңдеудің технологиялық процестерін басқару", "Управление технологическими процессами переработки нефти, нефтепродуктов и газа"),
     ],
     "fix": {"ru": {"2.2": "Применять своевременное выявление и устранение отклонений."},
             "kk": {"3.2": "Технологиялық операциялардың орындалуын және жабдықты қауіпсіз пайдалануды […]"}}},
    {"specialty": "electro", "prefix": "EL", "ru": "spk_07130100.pdf", "kk": None,
     "college": {"kk": "Жетісу облысы, «Сарқан политехникалық колледжі» МКҚК", "ru": "область Жетысу, ГККП «Сарканский политехнический колледж»"},
     "reg_no": "071301-006-0957-25", "url": "https://spk.edu.kz/images/it11/9/1.pdf",
     "names": [
         ("Электр жабдықтары тораптары мен механизмдерін құрастыру, монтаждау, реттеу және жөндеу", "Сборка, монтаж, регулировка и ремонт узлов и механизмов электрооборудования"),
         ("Өнеркәсіптік және азаматтық салаларда монтаждау, коммутациялау, бағдарламалау (WorldSkills)", "Монтаж, коммутация, программирование в промышленной и гражданской сферах (WorldSkills)"),
         ("Электр жабдықтарына техникалық қызмет көрсету және жөндеу", "Выполнение технического обслуживания и ремонта электрооборудования"),
         ("Электр жабдықтарының ақаусыз және сенімді жұмысын қамтамасыз ету", "Обеспечение исправной и надежной работы электрооборудования"),
     ],
     "fix": {"ru": {}, "kk": {}}},
]


def extract(project: Path, pdf: str, prefix: str | None = None) -> list:
    cmd = [sys.executable, "-I", str(project / "scripts/extract_op.py"), str(project / "raw/op" / pdf)]
    if prefix:
        cmd += ["--prefix", prefix]
    out = subprocess.run(cmd, capture_output=True, check=True, text=True).stdout
    return json.loads(out)


def english(project: Path, pdf: str) -> dict | None:
    """General module ООД 4 'Foreign language (English)' — kept because employers ask for technical English."""
    for m in extract(project, pdf, "(?:ООД|ЖБП|ЖБ)"):
        if m["n"] == 4:
            return {**m, "outcomes": [o for o in m["outcomes"] if o["id"].startswith("4.")]}
    return None


def main(project: Path) -> None:
    synth = json.loads((project / "data/modules_synthetic.json").read_text(encoding="utf-8"))
    modules, programs = [], []
    for p in REAL:
        ru = extract(project, p["ru"])
        kk = extract(project, p["kk"]) if p["kk"] else None
        assert len(ru) == len(p["names"]), (p["specialty"], len(ru))
        for i, m in enumerate(ru):
            kmap = {o["id"]: o["ru"] for o in kk[i]["outcomes"]} if kk else {}
            outs = []
            for o in m["outcomes"]:
                r = p["fix"]["ru"].get(o["id"], o["ru"])
                k = p["fix"]["kk"].get(o["id"], kmap.get(o["id"]))
                outs.append({"id": f"{p['prefix']}-ПМ{m['n']}-{o['id']}", "code": f"РО {o['id']}", "ru": r, "kk": k or r, "kk_missing": k is None})
            modules.append({"id": f"{p['prefix']}-ПМ{m['n']}", "code": f"ПМ {m['n']}", "specialty": p["specialty"],
                            "hours": m["hours"], "credits": m["credits"], "name": {"kk": p["names"][i][0], "ru": p["names"][i][1]},
                            "outcomes": outs, "provenance": "real_registry"})
        en_ru, en_kk = english(project, p["ru"]), (english(project, p["kk"]) if p["kk"] else None)
        if en_ru:
            kmap = {o["id"]: o["ru"] for o in en_kk["outcomes"]} if en_kk else {}
            modules.append({"id": f"{p['prefix']}-ООД4", "code": "ООД 4", "specialty": p["specialty"], "hours": en_ru["hours"],
                            "credits": en_ru["credits"], "general": True,
                            "name": {"kk": "Шетел тілі (ағылшын)", "ru": "Иностранный язык (английский)"},
                            "outcomes": [{"id": f"{p['prefix']}-ООД4-{o['id']}", "code": f"РО {o['id']}", "ru": o["ru"],
                                          "kk": kmap.get(o["id"], o["ru"]), "kk_missing": o["id"] not in kmap} for o in en_ru["outcomes"]],
                            "provenance": "real_registry"})
        programs.append({"specialty": p["specialty"], "provenance": "real_registry", "college": p["college"], "reg_no": p["reg_no"],
                         "url": p["url"], "kk_available": bool(p["kk"])})
    for m in synth["modules"]:
        modules.append({**m, "provenance": "synthetic"})
    # ООД 4 is the same typical general-education module in every registered program we parsed
    # (UKPK and SPK texts are identical), so synthetic programs get that typical module too.
    base = next(m for m in modules if m["id"] == "KIP-ООД4")
    for sp, pre in (("production", "PRD"), ("drilling", "DRL")):
        modules.append({**base, "id": f"{pre}-ООД4", "specialty": sp, "provenance": "typical_general",
                        "outcomes": [{**o, "id": o["id"].replace("KIP-", pre + "-")} for o in base["outcomes"]]})
    for s in synth["programs"]:
        programs.append({**s, "provenance": "synthetic"})
    out = {"_note": "Real registry modules (verbatim outcomes, line breaks joined) + labelled synthetic examples.", "programs": programs, "modules": modules}
    (project / "data/modules.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    for p in programs:
        ms = [m for m in modules if m["specialty"] == p["specialty"]]
        print(p["specialty"], p["provenance"], len(ms), "modules", sum(len(m["outcomes"]) for m in ms), "outcomes", sum(m["hours"] for m in ms), "h")


if __name__ == "__main__":
    main(Path(sys.argv[1]))

# Көпір: жұмыс берушілер мен колледж бағдарламасы арасындағы көпір

EdTech-хакатон, 01-кейс «Колледждерге арналған дағдылар». Атырау облысы, мұнай-газ саласы.

## Іске қосу
```bash
python3 -I scripts/scrape_enbek.py "$PWD"        # Enbek.kz → raw/enbek (сұраулар арасында 1 с үзіліс)
python3 -I scripts/make_college_demo.py "$PWD"   # синтетикалық колледж деректері (seed 42)
python3 -I scripts/build.py "$PWD"               # талдау → site/data.js
cd site && python3 -m http.server 8765           # http://127.0.0.1:8765
```
Сайт статикалық (HTML/CSS/JS, кітапхана қолданылмайды). Демо кезінде интернет қажет емес, тек Inter қаріпі Google Fonts-тан жүктеледі. Интернет болмаса, жүйелік қаріп қолданылады.

## Деректер
| Дерек | Шығу тегі | Файл |
|---|---|---|
| Вакансиялар, Атырау облысы | **нақты**, Enbek.kz, 17.12.2026 | raw/enbek/*.html, vacancies_raw.json |
| КИПиА вакансиялары, Атырау (5) | **нақты**, hh.kz, браузер арқылы | raw/hh/hh_vacancies.json |
| Оқу вакансиялары (6, біреуі дубль) | мысал, ойдан шығарылған жұмыс берушілер | data/vacancies_synthetic.json |
| ТжКБ түлектері мен жұмысқа орналасу | **нақты**, ҰСБ, 2025–2026 | raw/stat/tipo_2025_2026.xlsx → data/stats.json |
| Мамандық кодтары 07140100, 07130100 | **нақты**, ҰСБ кестесі | data/specialties.json |
| Оқу модульдері мен оқу нәтижелері | мысал (колледж сайты 403 қайтарды) | data/modules.json |
| Тәлімгер пікірлері | мысал | data/reviews.json |
| Колледж бағалары мен түлектердің жағдайы | мысал, сайтқа өз CSV-іңізді жүктеуге болады | data/college_demo.json |

## Әдіс
1. Вакансия мамандыққа кәсіп атауы бойынша бекітіледі. Мемлекеттік мекемелер (мектеп, балабақша, аурухана) талдаудан шығарылады.
2. Дубль: бір жұмыс беруші және мәтін ұқсастығы ≥ 0,8 (сөз үштіктерінің Жаккар коэффициенті).
3. Дағдылар `data/skills.json` сөздігіндегі синонимдер мен ережелер арқылы табылады. Үзінді вакансиядағы түпнұсқа жол, тек нөмірлеу мен артық бос орындар тазаланады.
4. Әр дағды оқу нәтижелерімен салыстырылады: бар / ішінара бар / жоқ.
5. Басымдық = (түрлі жұмыс берушілер + 0,5 × пікірлер) × {жоқ 1,0; ішінара 0,6; бар 0,1}.

## Нәтиже (КИПиА, 07140100)
25 вакансия бар: 19 нақты (Enbek.kz 14 + hh.kz 5) және 6 мысал. Дубльдер алынғаннан кейін 20 вакансия қалады, олар 17 жұмыс берушіге тиесілі, оның 12-сі нақты.
1. **Іске қосу-баптау жұмыстары (ПНР, loop check)**: 10 жұмыс беруші сұрайды (8-і нақты), бағдарламада жоқ. Ұсыныс: KIP-M3 модуліне қосу.
2. **Техникалық ағылшын тілі**: 5 жұмыс беруші (4-і нақты), бағдарламада жоқ.
3. **Автоматика жүйелері мен ПЛК диагностикасы**: 7 жұмыс беруші (4-і нақты) және 3 тәлімгер пікірі, бағдарламада ішінара бар. Ұсыныс: KIP-M3 модуліне қосу, стендте тексеру тапсырмасы дайын.
   Ескерту: нақты вакансияларда КИПиА мен автоматика жүйелерін диагностикалау аталады. «ПЛК» сөзі тікелей тек оқу вакансиялары мен тәлімгер пікірлерінде кездеседі.

Мысал бағалардағы KIP-M3 модулінің төмен балы сигналды көрсету үшін әдейі қойылған (seed 42).

## Жарияланған нұсқа

https://kopir-atyrau.vercel.app — `site/` папкасынан `vercel deploy --prod` арқылы жарияланады.

Дизайн: Cormorant Garamond + Inter Tight (OFL, `site/fonts`), GSAP + ScrollTrigger + Lenis (`site/vendor`). Суреттер Wikimedia Commons-тан алынған; авторлары мен лицензиялары `site/img/CREDITS.md` файлында және сайттың төменгі колонтитулында көрсетілген.

## Methodologist tools (December 2026)

- **Five oil specialties:** 07140100 KIPiA, 07130100 electrical equipment, 07240900 field production, 07110500 refining, 07240700 drilling.
  - Specialty is assigned from the Enbek.kz breadcrumb profession (`data/specialties.json`).
  - Synthetic demo postings are used only while a specialty has fewer than 20 real postings (`SYNTH_CUTOFF`).
- **Modules:**
  - KIPiA and refining come from the real registered programs of the Shymkent Polytechnic College; electrical equipment from the Sarkand Polytechnic College.
  - These were extracted with `scripts/extract_op.py` and assembled with `scripts/make_modules.py`.
  - The modules of Atyrau colleges are registered (`raw/registry`) but not published.
  - Production and drilling use labelled teaching examples (`data/modules_synthetic.json`).
- **Engine:** `site/engine.js` ports the rules of `scripts/build.py` to the browser.
  - `node tests/parity.js` checks every rule decision against Python; the result must be 0 mismatches.
  - `node tests/parsers.js` checks the CSV and registry-text parsers.
- **Workspace (`#/work`):**
  - Upload your own program: CSV `module_id, module_name, hours, outcome_id, outcome_text`, or text pasted from a registry PDF.
  - Run what-if scenarios: add or remove outcomes and move hours within a fixed budget.
  - See demand-weighted coverage before and after the change.
  - Save scenarios A/B and compare them.
  - Export to Word or Markdown for the Industrial council.
- **Assistant (`#/assistant`):** four steps, ending in a report adapted to the college's equipment, practice base, teacher internships and hours reserve.
  - `site/api/assistant.js` is a Vercel function that writes AI text and answers questions.
  - It reads `OPENAI_API_KEY` (and optionally `OPENAI_MODEL`, default `gpt-6.1-terra`) from Vercel environment variables.
  - Without a key, the page shows the rule-engine report only. All numbers come from the engine.
- **Statistics:**
  - Region comparison and the Atyrau 2020–2025 graduate trend (`scripts/build_stats.py`, stat.gov.kz).
  - Registry colleges per specialty and vacancy statistics.
  - A worked trace of one vacancy line on the method page.
  - Foreign standards counted in vacancy text (reference only).

## Curriculum development tools (17 December 2026)

- **Learning videos.** 20 external YouTube videos for 12 proposals (`data/videos.json`). Every ID was checked with YouTube oEmbed (it exists and can be embedded). Title and channel come from oEmbed. Thumbnails load first; the iframe (youtube-nocookie) loads only on click. The videos are not made by Көпір and are labelled as such.
- **Update path.** The overview shows 5 steps (gap → hours → bench task → equipment → Word for the council). Each step links to the tool that does it.
- **Workspace tools.** All data is stored in this browser only; there is no backend.
  - **A. Hours donor.** When the hours budget is exceeded, the workspace suggests the subject module with the least demand per hour, and one click moves the hours. This is a suggestion, not a decision.
  - **B. Employer survey.** A Word form and a CSV template. Answers are entered by hand or uploaded as CSV. An optional switch adds firms that rated a skill 4–5 to its demand with weight 0.5, the same weight as a mentor review. The skills ranking page stays vacancy-based.
  - **C. Approval route.** Проект → кафедра → Индустриальный совет → утверждено, with a dated history. The current status is included in the Word export. The whole specialty state can be exported and imported as JSON.
  - **D. Impact tracking.** A before/after form. The only pre-filled value is the demo module grade, and it is labelled «Пример». The site makes no predictions.
  - **E. Professional standard.** Paste the text of the standard; the same rules find which demanded skills it requires and compare them with the program. No standard text is bundled: the KAZENERGY copies of the Atameken standards returned 404, and adilet was unreachable, so nothing was invented.
- **Tests.** `node tests/parsers.js` also covers the survey CSV parser.

## Data updates, assistant, hero photos (18 December 2026)

- **Monthly update.** `.github/workflows/monthly.yml` runs on the 1st of every month (and by hand). It does four things:
  - Runs `scripts/update_monthly.py`. This collects Enbek.kz again and merges the result with earlier runs (`first_seen` / `last_seen`). It also checks that every YouTube video still exists and removes the ones that are gone.
  - Rebuilds, then runs the tests.
  - Commits the result.
  - Deploys to Vercel. This needs the repository secret `VERCEL_TOKEN`; without it, deploy by hand.
- **Rolling window.** A vacancy counts for 180 days after the last day it was seen.
- **Change log.** `data/updates.json` records, for each month: vacancies found, how many are new or closed, and the number of gaps per specialty.
- **Freshness on the site.** The overview shows the last update and the next one. The method page shows how often each source is updated and the change log (sources are listed in `data/sources.json`).
- **Assistant.**
  - **Conversation:** it remembers earlier turns. A quoted vacancy line becomes a link to the real posting; vacancy ids that are not in the data are dropped.
  - **Lesson plan:** built for each new learning outcome. It covers theory and practice lessons (1 lesson = 2 academic hours), topics, videos, the bench task and the assessment criteria. It works without AI. AI can optionally add the lesson goal, activities and check questions.
- **Overview hero.** The Atyrau (Jaiyq) photo and the specialty's photo take turns every 18 s. With reduced motion, only the specialty photo is shown.

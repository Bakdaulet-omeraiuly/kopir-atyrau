/* Көпір — client app (no dependencies). Data: window.APP_DATA from data.js */
(function () {
  "use strict";
  const D = window.APP_DATA;
  const $ = (s, el = document) => el.querySelector(s);
  const main = $("#main");

  /* ---------- i18n ---------- */
  const T = {
    kk: {
      tagline: "Жұмыс берушілер мен колледж бағдарламасы арасындағы көпір",
      hero_title: "Жұмыс берушілердің талабы және <em>бағдарламадағы олқылықтар</em>",
      hero_lead: "Атырау облысындағы вакансиялар колледж модульдерімен салыстырылды. Олқылықтар мен модульге дайын ұсыныстар төменде.",
      hero_cta: "Басты олқылықты ашу", gaps_split: "{g} жоқ · {p} ішінара",
      k_where: "Негізгі нәтиже", gaps_title: "Үш басты олқылық", gaps_lead: "Жұмыс берушілер сұрайды, бірақ модульдерде жоқ немесе толық емес.",
      emp_ask: " жұмыс беруші сұрайды", see_ev: "Дәлелдер мен ұсыныс",
      act_title: "Бір модульге {n} толықтыру: {m}", act_grade: "Осы модульдің орташа балы — {g} (мысал дерек).",
      k_all: "Толық тізім", how_calc: "Қалай есептелді?",
      lg_real: "нақты жұмыс беруші", lg_synth: "мысал жұмыс беруші", lg_prio: "Басымдық = (жұмыс берушілер + 0,5 × пікірлер) × олқылық коэффициенті",
      sk_lead_short: "Жолды басып, жұмыс берушілердің сөздерін және модульге ұсынысты ашыңыз.",
      k_said: "Жұмыс берушілердің сөзі", k_prog: "Колледж бағдарламасы", k_do: "Не өзгерту керек",
      k_official: "Ресми статистика", k_grades: "Колледж ішінде",
      dv_insight_short: "Өңірде {v} бос орын бар, ал {g} түлектің тек {s}-і ({p}%) мамандығы бойынша жұмыс істейді.",
      dv_gaps: "Бағдарламада жоқ немесе ішінара бар дағдылар: {gaps}. Себепті түлектер сауалнамасы арқылы тексеру керек.",
      has_gap: "олқылық",
      region: "Атырау облысы", specialty: "Мамандық",
      nav_overview: "Шолу", nav_skills: "Дағдылар", nav_modules: "Модульдер", nav_graduates: "Түлектер мен үлгерім", nav_method: "Деректер мен әдістеме",
      footer: "Вакансиялар: Enbek.kz және hh.kz ашық хабарландырулары. Статистика: ҚР Ұлттық статистика бюросы. Модульдер, тәлімгер пікірлері және колледж бағалары — «мысал» деп белгіленген оқу деректері.",
      skip: "Негізгі мазмұнға өту",
      ov_eyebrow: "Методиске арналған шолу",
      ov_title: "Жұмыс берушілер нені талап етеді және бағдарламаға нені қосу керек?",
      ov_lead: "Сервис өңірдегі вакансиялардан дағдыларды алып, бір дағдының әртүрлі тұжырымдарын біріктіреді, қайталанған хабарландыруларды санамайды және оларды модульдердің оқу нәтижелерімен салыстырады.",
      step1: "Жоғарыдан мамандықты таңдаңыз.", step2: "Басым дағдыны ашып, жұмыс берушілердің нақты сөздерін қараңыз.", step3: "Модульге дайын ұсынысты және тексеру тапсырмасын жүктеп алыңыз.",
      kpi_vac: "Жиналған вакансиялар", kpi_vac_note: "Enbek.kz, {date}",
      kpi_uniq: "Дубльсіз вакансиялар", kpi_uniq_note: "{n} қайталану алынып тасталды",
      kpi_emp: "Түрлі жұмыс берушілер", kpi_emp_note: "дубльдерсіз",
      kpi_gaps: "Олқылықтар", kpi_gaps_note: "толық жоқ / ішінара бар",
      top_label: "Басты қорытынды", top_employers: "{n} түрлі жұмыс беруші", top_reviews: "{n} тәлімгер пікірі",
      top_module: "Жаңарту: {m}", open_card: "Дағды карточкасын ашу", open_module: "Модуль ұсынысын қарау",
      module_signal: "Бір модульге бірнеше ұсыныс", module_signal_txt: "{m} модуліне {n} дағды бойынша толықтыру ұсынылады. Бұл модульдің орташа балы — {g} (мысал дерек).",
      rank_title: "Дағдылар рейтингі", see_all: "Барлық дағдылар",
      st_gap: "Бағдарламада жоқ", st_partial: "Ішінара бар", st_covered: "Бағдарламада бар",
      col_rank: "№", col_skill: "Дағды", col_emp: "Жұмыс берушілер", col_vac: "Вакансиялар", col_rev: "Пікірлер", col_status: "Бағдарламада", col_prio: "Басымдық",
      sk_title: "Дағдылар рейтингі", sk_lead: "Рейтинг = (түрлі жұмыс берушілер + 0,5 × тәлімгер пікірлері) × олқылық коэффициенті. Жолды басып, дәлелдерді ашыңыз.",
      back_skills: "Дағдылар рейтингіне оралу",
      d_employers: "Түрлі жұмыс берушілер", d_vacancies: "Вакансиялар (дубльсіз)", d_dups: "Алынып тасталған дубльдер", d_reviews: "Тәлімгер пікірлері",
      why_title: "Неге бұл дағды басым?",
      why_txt: "Басымдық = ({e} жұмыс беруші + 0,5 × {r} пікір) × {f} ({s}) = {p}.",
      ev_title: "Вакансиялардан үзінділер", ev_lead: "Мәтін вакансиядан алынды (тек нөмірлеу мен артық бос орындар тазаланды). Сәйкес келген сөздер белгіленген.",
      open_src: "Enbek.kz-те ашу", published: "Жарияланды", dup_title: "Санақтан алынып тасталған дубльдер ({n})",
      dup_txt: "{a} хабарландыруы {b} хабарландыруымен {s}% сәйкес келеді (бір жұмыс беруші).",
      rev_title: "Практика тәлімгерлерінің пікірлері",
      merged_title: "Біріктірілген тұжырымдар", merged_lead: "Бұл әртүрлі сөздер бір дағдыға жатқызылды:",
      cov_title: "Бағдарламамен салыстыру", cov_covered: "Мына оқу нәтижелері бұл дағдыны қамтиды:", cov_related: "Жақын оқу нәтижелері бар, бірақ дағды толық қамтылмаған:", cov_gap: "Модульдердің ешқайсысында бұл дағдыға сәйкес оқу нәтижесі жоқ.",
      prop_title: "Модульге ұсыныс", prop_module: "Жаңартылатын модуль", prop_general: "Жалпы білім беру пәндері (модульден тыс)",
      before: "Қазіргі оқу нәтижелері", after: "Жаңартылғаннан кейін", new_outcome: "Жаңа", hours: "Сағат: {t} теория + {p} практика",
      topics: "Тақырыптар", lab_title: "Оқу стендіндегі тексеру тапсырмасы", criteria: "Бағалау критерийлері",
      download_md: "Ұсынысты жүктеу (.md)", print: "Басып шығару / PDF", no_prop: "Бұл дағды бағдарламада бар, өзгеріс қажет емес.",
      md_title: "Оқу модулін жаңарту ұсынысы",
      mod_title: "Модульдер", mod_lead: "Әр модульдің оқу нәтижелері, орташа үлгерімі және оған келіп түскен ұсыныстар.",
      mod_avg: "Орташа балл", mod_low: "60-тан төмен", mod_props: "Ұсынылған толықтырулар", mod_none: "Ұсыныс жоқ — модуль сұранысқа сәйкес.",
      gr_title: "Түлектер мен үлгерім", gr_lead: "Ресми статистика, колледждің ішкі деректері және вакансиялар бір жерде.",
      gr_region: "Атырау облысы: ТжКБ түлектері (ресми)", gr_region_src: "Дереккөз: ҚР Ұлттық статистика бюросы, 2025–2026 оқу жылының басына.",
      gr_grads: "Түлектер", gr_employed: "Жұмысқа орналасты", gr_study: "Оқуын жалғастырды", gr_other: "Басқа / белгісіз",
      gr_students: "Студенттер", gr_admitted: "Қабылданды", gr_dropped: "Оқудан шығып қалды",
      gr_country: "Қазақстан бойынша жұмысқа орналасу: {p}%",
      gr_caveat: "Ресми «жұмысқа орналасты» көрсеткіші түлектің мамандығы бойынша жұмыс істейтінін көрсетпейді. Мұны колледждің өз деректері ғана көрсете алады.",
      gr_nat: "Мамандық бойынша ел деңгейінде", gr_nat_txt: "{code} «{name}»: Қазақстанда {g} түлек, {e} студент оқиды, {a} қабылданды.",
      gr_college: "Колледж деректері: 2026 түлектері", gr_demo: "Мысал дерек", gr_uploaded: "Жүктелген дерек",
      s_spec: "Мамандығы бойынша", s_other: "Басқа салада", s_study: "Оқуда", s_unemp: "Жұмыссыз",
      dv_title: "Сұраныс пен түлектер", dv_vac: "Өңірдегі бос орындар (дубльсіз)", dv_grads: "Колледж түлектері", dv_spec: "Мамандығы бойынша жұмыс істейді",
      dv_insight: "Өңірде қазір осы мамандық бойынша {v} бос орын бар, ал {g} түлектің тек {s}-і ({p}%) мамандығы бойынша жұмыс істейді. Сонымен қатар жұмыс берушілер сұрайтын мына дағдылар бағдарламада жоқ немесе ішінара ғана бар: {gaps}. Бұл байланысты тексеру үшін түлектерден сауалнама алу керек.",
      dv_note: "Вакансиялар — бір күнгі үзінді (Enbek.kz, hh.kz және 5 мысал), жылдық сұраныс емес.",
      gpa_title: "Модульдер бойынша үлгерім", gpa_lead: "Тік сызық — 60 балл шегі. Мыс түсі — орташа балл 70-тен төмен.",
      gpa_signal: "«{m}» модулінде орташа балл ең төмен ({g}), әрі дағды олқылықтары да осы модульге түседі. Оны бірінші жаңарту керек.",
      gpa_by_status: "Түлектердің орташа балы, жұмыс жағдайы бойынша", col_status2: "Жағдайы", col_count: "Саны", col_gpa: "Орташа балл",
      up_title: "Колледждің өз деректерін жүктеу", up_lead: "CSV пішімі: student, status, содан кейін әр модуль коды бағанында балл (0–100). status: specialty / other / study / unemployed. Дерек тек осы браузерде сақталады.",
      up_template: "Үлгі CSV жүктеу", up_reset: "Мысал деректерге қайту", up_ok: "Дерек жүктелді: {n} түлек", up_err: "CSV оқылмады: {e}",
      me_title: "Деректер мен әдістеме", me_lead: "Әр сан қайдан алынғанын осы жерден тексеруге болады.",
      me_sources: "Дереккөздер", me_pipeline: "Өңдеу қадамдары", me_excluded: "Талдауға кірмеген хабарландырулар", me_limits: "Шектеулер",
      src_enbek: "Enbek.kz — Атырау облысы, ашық вакансиялар", src_stat: "Ұлттық статистика бюросы — ТжКБ кестелері", src_modules: "Оқу модульдері", src_reviews: "Тәлімгер пікірлері", src_college: "Колледж бағалары мен түлектер жағдайы",
      prov_real: "Нақты", prov_synth: "Мысал",
      pipe: ["Enbek.kz-тен Атырау облысы бойынша КИПиА, автоматика, электромонтер және т.б. сұраулармен хабарландырулар жиналды; hh.kz-тен 5 КИПиА вакансиясы қосылды.", "Хабарландыру мамандыққа кәсіп атауы бойынша бекітілді; мемлекеттік мекемелер (мектеп, балабақша, аурухана) мұнай-газ талдауынан шығарылды.", "Дубль: бір жұмыс беруші + мәтін ұқсастығы ≥ 80% (сөз үштіктерінің Жаккар коэффициенті).", "Дағдылар ашық сөздік бойынша табылады: әр дағдының синонимдері мен ережелері бар. Үзінді — вакансиядағы түпнұсқа жол (тек нөмірлеу мен артық бос орындар тазаланған).", "Әр дағды модульдердің оқу нәтижелерімен салыстырылады: бар / ішінара бар / жоқ.", "Басымдық = (түрлі жұмыс берушілер + 0,5 × тәлімгер пікірлері) × коэффициент (жоқ 1,0; ішінара 0,6; бар 0,1)."],
      limits: ["Вакансиялар — {date} күнгі бір үзінді; маусымдық өзгерістер ескерілмеген.", "Колледж сайты (apolitcol.kz) автоматты сұрауға 403 қайтарды, сондықтан модульдер — типтік құрылымдағы оқу мысалы.", "Тәлімгер пікірлері мен колледж бағалары — синтетикалық мысал; колледж өз CSV-ін жүктей алады.", "Дағды сөздігі қолмен жасалған; жаңа сөздер кездессе, сөздікті толықтыру керек.", "Кейстің 20–30 вакансия талабына жету үшін КИПиА бойынша 6 оқу вакансиясы қосылды (біреуі әдейі дубль); олар «мысал» деп белгіленген. Нақты вакансияларда КИПиА мен автоматика жүйелерін диагностикалау аталады, ал «ПЛК» сөзі тікелей тек оқу вакансиялары мен тәлімгер пікірлерінде кездеседі.", "Мысал бағалар модульдердің орташа мәнін алдын ала таңдап генерацияланған (seed 42); KIP-M3 модулінің төмен балы сигналды көрсету үшін әдейі қойылған, нақты қорытынды емес."],
      reason_old: "180 күннен бұрын жабылған", reason_not_specialty: "Мамандыққа жатпайды", reason_not_oil_gas: "Мұнай-газ саласы емес (мемлекеттік мекеме)",
      col_title: "Хабарландыру", col_employer: "Жұмыс беруші", col_reason: "Себебі",
      copied: "Файл жүктелді", vacancies_word: "вакансия",
      real_of: "оның ішінде нақты: {n}", split: "нақты {r} + мысал {s}",
      merged_terms: "Мәтіндерде кездескен және бір дағдыға біріктірілген сөздер:", sample_lines: "Мысал тұжырымдар",
      src_hh: "hh.kz — Атырау облысы, ашық вакансиялар (браузер арқылы)", src_synth_vac: "Оқу вакансиялары (ойдан шығарылған жұмыс берушілер)",
      demo_vac: "Мысал вакансия (ойдан шығарылған жұмыс беруші)",
      emp_rule: "Жұмыс беруші ретінде хабарландыруды берген ұйым саналады. Рекрутинг агенттігі (мысалы, ELEMENTOR RECRUITMENT) жеке жұмыс беруші болып есептеледі, өйткені хабарландыруда соңғы тапсырыс беруші аталмаған. Нақты және мысал жұмыс берушілер бөлек көрсетіледі."
    },
    ru: {
      tagline: "Мост между работодателями и программой колледжа",
      hero_title: "Что просят работодатели и <em>чего нет в программе</em>",
      hero_lead: "Вакансии Атырауской области сопоставлены с модулями колледжа. Ниже — разрывы и готовые дополнения к модулям.",
      hero_cta: "Открыть главный разрыв", gaps_split: "{g} нет · {p} частично",
      k_where: "Главный результат", gaps_title: "Три главных разрыва", gaps_lead: "Работодатели просят, а в модулях этого нет или есть частично.",
      emp_ask: " работодателей просят", see_ev: "Источники и предложение",
      act_title: "{n} дополнения в один модуль: {m}", act_grade: "Средний балл по этому модулю — {g} (пример данных).",
      k_all: "Полный список", how_calc: "Как считается?",
      lg_real: "реальный работодатель", lg_synth: "учебный работодатель", lg_prio: "Приоритет = (работодатели + 0,5 × отзывы) × коэффициент разрыва",
      sk_lead_short: "Нажмите на строку, чтобы открыть формулировки работодателей и дополнение к модулю.",
      k_said: "Что пишут работодатели", k_prog: "Программа колледжа", k_do: "Что изменить",
      k_official: "Официальная статистика", k_grades: "Внутри колледжа",
      dv_insight_short: "В регионе {v} вакансий, а из {g} выпускников по специальности работают только {s} ({p}%).",
      dv_gaps: "Навыков нет или они есть частично: {gaps}. Причину нужно проверить опросом выпускников.",
      has_gap: "разрыв",
      region: "Атырауская область", specialty: "Специальность",
      nav_overview: "Обзор", nav_skills: "Навыки", nav_modules: "Модули", nav_graduates: "Выпускники и успеваемость", nav_method: "Данные и методика",
      footer: "Вакансии: открытые объявления Enbek.kz и hh.kz. Статистика: Бюро национальной статистики РК. Модули, отзывы наставников и оценки колледжа — учебные данные с пометкой «пример».",
      skip: "Перейти к содержанию",
      ov_eyebrow: "Обзор для методиста",
      ov_title: "Что требуют работодатели и что добавить в программу?",
      ov_lead: "Сервис извлекает навыки из вакансий региона, объединяет разные формулировки одного навыка, не учитывает дубли объявлений и сопоставляет навыки с результатами обучения по модулям.",
      step1: "Выберите специальность вверху.", step2: "Откройте приоритетный навык и посмотрите формулировки работодателей.", step3: "Скачайте готовое дополнение к модулю и проверочное задание.",
      kpi_vac: "Собрано вакансий", kpi_vac_note: "Enbek.kz, {date}",
      kpi_uniq: "Вакансий без дублей", kpi_uniq_note: "исключено дублей: {n}",
      kpi_emp: "Разных работодателей", kpi_emp_note: "без дублей",
      kpi_gaps: "Разрывы", kpi_gaps_note: "нет в программе / частично",
      top_label: "Главный вывод", top_employers: "Разных работодателей: {n}", top_reviews: "Отзывов наставников: {n}",
      top_module: "Обновить: {m}", open_card: "Открыть карточку навыка", open_module: "Смотреть дополнение к модулю",
      module_signal: "Несколько предложений в один модуль", module_signal_txt: "В модуль {m} предлагается добавить {n} навыка. Средний балл по модулю — {g} (пример данных).",
      rank_title: "Рейтинг навыков", see_all: "Все навыки",
      st_gap: "Нет в программе", st_partial: "Частично", st_covered: "Есть в программе",
      col_rank: "№", col_skill: "Навык", col_emp: "Работодатели", col_vac: "Вакансии", col_rev: "Отзывы", col_status: "В программе", col_prio: "Приоритет",
      sk_title: "Рейтинг навыков", sk_lead: "Рейтинг = (разные работодатели + 0,5 × отзывы наставников) × коэффициент разрыва. Нажмите на строку, чтобы открыть источники.",
      back_skills: "Назад к рейтингу навыков",
      d_employers: "Разных работодателей", d_vacancies: "Вакансий (без дублей)", d_dups: "Исключено дублей", d_reviews: "Отзывов наставников",
      why_title: "Почему навык приоритетный?",
      why_txt: "Приоритет = ({e} работодателей + 0,5 × {r} отзывов) × {f} ({s}) = {p}.",
      ev_title: "Фрагменты вакансий", ev_lead: "Текст взят из вакансии (убраны только нумерация и лишние пробелы). Совпавшие слова выделены.",
      open_src: "Открыть на Enbek.kz", published: "Опубликовано", dup_title: "Дубли, исключённые из подсчёта ({n})",
      dup_txt: "Объявление {a} совпадает с {b} на {s}% (тот же работодатель).",
      rev_title: "Отзывы наставников практики",
      merged_title: "Объединённые формулировки", merged_lead: "Эти разные формулировки отнесены к одному навыку:",
      cov_title: "Сопоставление с программой", cov_covered: "Навык покрывают результаты обучения:", cov_related: "Есть близкие результаты обучения, но навык покрыт не полностью:", cov_gap: "Ни в одном модуле нет результата обучения по этому навыку.",
      prop_title: "Дополнение к модулю", prop_module: "Модуль для обновления", prop_general: "Общеобразовательные дисциплины (вне модуля)",
      before: "Текущие результаты обучения", after: "После обновления", new_outcome: "Новое", hours: "Часы: {t} теория + {p} практика",
      topics: "Темы", lab_title: "Проверочное задание на учебном стенде", criteria: "Критерии оценки",
      download_md: "Скачать предложение (.md)", print: "Печать / PDF", no_prop: "Навык уже есть в программе, изменения не нужны.",
      md_title: "Предложение по обновлению учебного модуля",
      mod_title: "Модули", mod_lead: "Результаты обучения каждого модуля, средняя успеваемость и поступившие предложения.",
      mod_avg: "Средний балл", mod_low: "Ниже 60", mod_props: "Предлагаемые дополнения", mod_none: "Предложений нет — модуль соответствует спросу.",
      gr_title: "Выпускники и успеваемость", gr_lead: "Официальная статистика, внутренние данные колледжа и вакансии в одном месте.",
      gr_region: "Атырауская область: выпускники ТиПО (официально)", gr_region_src: "Источник: Бюро национальной статистики РК, на начало 2025–2026 учебного года.",
      gr_grads: "Выпускники", gr_employed: "Трудоустроены", gr_study: "Продолжили обучение", gr_other: "Прочее / нет данных",
      gr_students: "Студентов", gr_admitted: "Принято", gr_dropped: "Выбыло до окончания",
      gr_country: "Трудоустройство по Казахстану: {p}%",
      gr_caveat: "Официальный показатель «трудоустроены» не говорит, работает ли выпускник по специальности. Это видно только из данных самого колледжа.",
      gr_nat: "По специальности в целом по стране", gr_nat_txt: "{code} «{name}»: по Казахстану {g} выпускников, обучается {e}, принято {a}.",
      gr_college: "Данные колледжа: выпуск 2026", gr_demo: "Пример данных", gr_uploaded: "Загруженные данные",
      s_spec: "По специальности", s_other: "В другой сфере", s_study: "Учатся", s_unemp: "Не работают",
      dv_title: "Спрос и выпускники", dv_vac: "Вакансий в регионе (без дублей)", dv_grads: "Выпускников колледжа", dv_spec: "Работают по специальности",
      dv_insight: "Сейчас в регионе {v} вакансий по этой специальности, а из {g} выпускников по специальности работают только {s} ({p}%). При этом навыки, которые просят работодатели, отсутствуют или частично есть в программе: {gaps}. Чтобы проверить эту связь, нужен опрос выпускников.",
      dv_note: "Вакансии — срез за один день (Enbek.kz, hh.kz и 5 учебных), а не годовой спрос.",
      gpa_title: "Успеваемость по модулям", gpa_lead: "Вертикальная линия — порог 60 баллов. Медным цветом — средний балл ниже 70.",
      gpa_signal: "В модуле «{m}» самый низкий средний балл ({g}), и разрывы навыков тоже относятся к нему. Его стоит обновить первым.",
      gpa_by_status: "Средний балл выпускников по статусу трудоустройства", col_status2: "Статус", col_count: "Кол-во", col_gpa: "Средний балл",
      up_title: "Загрузить данные своего колледжа", up_lead: "Формат CSV: student, status, далее столбцы с кодами модулей и баллами (0–100). status: specialty / other / study / unemployed. Данные хранятся только в этом браузере.",
      up_template: "Скачать шаблон CSV", up_reset: "Вернуть пример данных", up_ok: "Данные загружены: {n} выпускников", up_err: "Не удалось прочитать CSV: {e}",
      me_title: "Данные и методика", me_lead: "Здесь можно проверить, откуда взята каждая цифра.",
      me_sources: "Источники", me_pipeline: "Шаги обработки", me_excluded: "Объявления, не вошедшие в анализ", me_limits: "Ограничения",
      src_enbek: "Enbek.kz — Атырауская область, открытые вакансии", src_stat: "Бюро национальной статистики — таблицы ТиПО", src_modules: "Учебные модули", src_reviews: "Отзывы наставников", src_college: "Оценки и трудоустройство выпускников колледжа",
      prov_real: "Реальные", prov_synth: "Пример",
      pipe: ["С Enbek.kz собраны объявления Атырауской области по запросам КИПиА, автоматика, электромонтер и др.; с hh.kz добавлено 5 вакансий КИПиА.", "Объявление привязано к специальности по названию профессии; госучреждения (школы, сады, больницы) исключены из анализа нефтегазовой отрасли.", "Дубль: тот же работодатель + сходство текста ≥ 80% (коэффициент Жаккара по тройкам слов).", "Навыки находятся по открытому словарю: у каждого навыка есть синонимы и правила. Фрагмент — исходная строка вакансии (убраны только нумерация и лишние пробелы).", "Каждый навык сопоставляется с результатами обучения модулей: есть / частично / нет.", "Приоритет = (разные работодатели + 0,5 × отзывы наставников) × коэффициент (нет 1,0; частично 0,6; есть 0,1)."],
      limits: ["Вакансии — срез на {date}; сезонность не учтена.", "Сайт колледжа (apolitcol.kz) вернул 403 на автоматический запрос, поэтому модули — учебный пример по типовой структуре.", "Отзывы наставников и оценки колледжа — синтетический пример; колледж может загрузить свой CSV.", "Словарь навыков составлен вручную; новые формулировки нужно добавлять в словарь.", "Чтобы выполнить требование кейса 20–30 вакансий, по КИПиА добавлено 6 учебных вакансий (одна — намеренный дубль); они помечены «пример». В реальных вакансиях говорится о диагностике КИПиА и систем автоматики, а слово «ПЛК» напрямую встречается только в учебных вакансиях и отзывах наставников.", "Учебные оценки сгенерированы с заранее выбранными средними по модулям (seed 42); низкий балл KIP-M3 заложен намеренно, чтобы показать сигнал, и не является реальным выводом."],
      reason_old: "Закрыта более 180 дней назад", reason_not_specialty: "Не относится к специальности", reason_not_oil_gas: "Не нефтегазовая отрасль (госучреждение)",
      col_title: "Объявление", col_employer: "Работодатель", col_reason: "Причина",
      copied: "Файл скачан", vacancies_word: "вакансий",
      real_of: "из них реальных: {n}", split: "реальных {r} + пример {s}",
      merged_terms: "Слова, найденные в текстах и объединённые в один навык:", sample_lines: "Примеры формулировок",
      src_hh: "hh.kz — Атырауская область, открытые вакансии (через браузер)", src_synth_vac: "Учебные вакансии (вымышленные работодатели)",
      demo_vac: "Учебная вакансия (вымышленный работодатель)",
      emp_rule: "Работодателем считается организация, разместившая объявление. Рекрутинговое агентство (например, ELEMENTOR RECRUITMENT) считается отдельным работодателем, так как конечный заказчик в объявлении не указан. Реальные и учебные работодатели показаны отдельно."
    }
  };

  const state = {
    lang: localStorage.getItem("kopir.lang") || "kk",
    spec: localStorage.getItem("kopir.spec") || "kipia",
  };

  const t = (k, vars) => {
    let s = (T[state.lang] && T[state.lang][k]) ?? T.kk[k] ?? k;
    if (vars && typeof s === "string") s = s.replace(/\{(\w+)\}/g, (_, v) => (vars[v] ?? ""));
    return s;
  };
  const L = (o) => (o ? (o[state.lang] ?? o.ru ?? o.kk ?? "") : "");
  const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fmt = (n) => Number(n).toLocaleString("ru-RU");
  const fmtP = (n) => Number(n).toLocaleString("ru-RU", { maximumFractionDigits: 1 });
  const pct = (a, b) => (b ? Math.round((a / b) * 1000) / 10 : 0);

  /* ---------- icons ---------- */
  const IC = {
    gap: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5.5 5.5l5 5M10.5 5.5l-5 5" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>',
    partial: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 1.5a6.5 6.5 0 0 1 0 13z" fill="currentColor"/></svg>',
    covered: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M5 8.2l2 2 4-4.4" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    ext: '<svg viewBox="0 0 16 16" aria-hidden="true" width="14" height="14"><path d="M9 3h4v4M13 3L7.5 8.5M12 9.5V13H3V4h3.5" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    download: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M10 3v10m0 0l-4-4m4 4l4-4M4 16h12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    print: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M6 7V3h8v4M6 14H4V8h12v6h-2M6 11h8v6H6z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/></svg>',
    arrow: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 10h12m0 0l-5-5m5 5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    back: '<svg viewBox="0 0 20 20" aria-hidden="true" width="16" height="16"><path d="M16 10H4m0 0l5-5m-5 5l5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    info: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="6.5" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 7v4M8 5h.01" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  };
  const statusBadge = (s) => `<span class="badge badge--${s}">${IC[s]}${esc(t("st_" + s))}</span>`;
  const provBadge = (p) => p === "real"
    ? `<span class="badge badge--real">${esc(t("prov_real"))}</span>`
    : `<span class="badge badge--synthetic">${IC.info}${esc(t("prov_synth"))}</span>`;

  /* ---------- data helpers ---------- */
  const spec = () => D.specialties.find((s) => s.id === state.spec) || D.specialties[0];
  const vacs = () => D.vacancies.filter((v) => v.specialty === state.spec);
  const uniqVacs = () => vacs().filter((v) => !v.duplicate_of);
  const skills = () => D.skills.filter((s) => s.specialty === state.spec).sort((a, b) => a.rank - b.rank);
  const modules = () => D.modules.filter((m) => m.specialty === state.spec);
  const moduleById = (id) => D.modules.find((m) => m.id === id);
  const mc = (m) => (m ? m.code || m.id : "");
  const oc = (o) => (o ? o.code || o.id : "");
  const vacById = (id) => D.vacancies.find((v) => v.id === id);
  const fmtDate = (iso) => { const [y, m, d] = iso.split("-"); return `${d}.${m}.${y}`; };

  function hl(text, patterns) {
    let out = esc(text);
    (patterns || []).forEach((p) => {
      try {
        const re = new RegExp(`[\\p{L}\\d]*(?:${p.replace(/\\b/g, "")})[\\p{L}\\d]*`, "giu");
        out = out.replace(re, (m) => `<mark>${m}</mark>`);
      } catch (e) { /* ignore bad pattern */ }
    });
    return out.replace(/<mark>([^<]*)<mark>([^<]*)<\/mark>([^<]*)<\/mark>/g, "<mark>$1$2$3</mark>");
  }

  /* ---------- college data (demo or uploaded) ---------- */
  function collegeData() {
    const saved = localStorage.getItem("kopir.college." + state.spec);
    if (saved) { try { return { ...JSON.parse(saved), uploaded: true }; } catch (e) { /* fallthrough */ } }
    const ids = new Set(D.college_demo.students.filter((s) => s.specialty === state.spec).map((s) => s.student));
    return {
      uploaded: false,
      students: D.college_demo.students.filter((s) => ids.has(s.student)).map((s) => ({ student: s.student, status: s.status })),
      grades: D.college_demo.grades.filter((g) => ids.has(g.student)),
    };
  }
  function moduleStats(cd) {
    const by = {};
    cd.grades.forEach((g) => { (by[g.module] = by[g.module] || []).push(g.score); });
    const res = {};
    Object.entries(by).forEach(([m, arr]) => {
      res[m] = { avg: Math.round(arr.reduce((a, b) => a + b, 0) / arr.length), low: arr.filter((x) => x < 60).length, n: arr.length };
    });
    return res;
  }
  function parseCSV(text) {
    const rows = text.trim().split(/\r?\n/).map((r) => r.split(/[;,]/).map((c) => c.trim()));
    const head = rows.shift().map((h) => h.toLowerCase());
    const si = head.indexOf("student"), st = head.indexOf("status");
    if (si < 0 || st < 0) throw new Error("student, status");
    const allowed = ["specialty", "other", "study", "unemployed"];
    const students = [], grades = [];
    rows.filter((r) => r.length > 1).forEach((r) => {
      const status = (r[st] || "").toLowerCase();
      if (!allowed.includes(status)) throw new Error(`status "${r[st]}"`);
      students.push({ student: r[si], status });
      head.forEach((h, i) => {
        if (i === si || i === st || r[i] === "" || r[i] == null) return;
        const score = Number(r[i]);
        if (Number.isNaN(score) || score < 0 || score > 100) throw new Error(`${h}: "${r[i]}"`);
        grades.push({ student: r[si], module: h.toUpperCase(), score });
      });
    });
    if (!students.length) throw new Error("0 rows");
    return { students, grades };
  }

  /* ---------- downloads ---------- */
  function download(name, text, type = "text/markdown") {
    const blob = new Blob([text], { type: type + ";charset=utf-8" });
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob); a.download = name;
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(a.href), 1000);
    toast(t("copied"));
  }
  function toast(msg) {
    const el = $("#toast"); el.textContent = msg; el.classList.add("is-on");
    clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove("is-on"), 2200);
  }

  function proposalMarkdown(s) {
    const p = s.proposal, m = p.module_hint ? moduleById(p.module_hint) : null;
    const lines = [`# ${t("md_title")}`, "", `**${t("specialty")}:** ${spec().code} ${L(spec().name)}`, `**${t("region")}**`, "",
      `## ${L(s.name)}`, "", `- ${t("d_employers")}: ${s.n_employers} (${s.employers.join("; ")})`,
      `- ${t("d_vacancies")}: ${s.vacancies.length}`, `- ${t("d_reviews")}: ${s.n_reviews}`, `- ${t("col_status")}: ${t("st_" + s.coverage.status)}`, "",
      `### ${t("ev_title")}`];
    s.mentions.filter((x) => !x.duplicate).forEach((x) => { const v = vacById(x.vacancy); lines.push(`> ${x.text}`, `> — ${x.employer}, «${v.title}», ${v.url || t("demo_vac")}`, ""); });
    lines.push(`### ${t("prop_module")}: ${m ? `${mc(m)} ${L(m.name)}` : t("prop_general")}`, "");
    if (m) { lines.push(`**${t("before")}:**`); m.outcomes.forEach((o) => lines.push(`- ${oc(o)}: ${L(o)}`)); lines.push(""); }
    lines.push(`**${t("new_outcome")}:** ${L(p.outcome)}`, "", t("hours", { t: p.hours.theory, p: p.hours.practice }), "",
      `**${t("topics")}:**`, ...L(p.topics).map((x) => `- ${x}`), "", `### ${t("lab_title")}`, L(p.lab_task), "",
      `**${t("criteria")}:**`, ...L(p.criteria).map((x) => `- [ ] ${x}`), "");
    if ((s.videos || []).length) lines.push(`**${t("vid_md")}:**`, ...s.videos.map((v) => `- ${v.title} (${v.channel}) — https://www.youtube.com/watch?v=${v.id}`), "");
    return lines.join("\n");
  }



  /* ---------- update path: 5 steps, each one line + where the site does it ---------- */
  const PI = {
    rank: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
    hours: '<svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 3"/></svg>',
    bench: '<svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="12" rx="2"/><path d="M7 21h10M9 9h2M13 9h2M9 13h6"/></svg>',
    equip: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 7l3-3 3 3-3 3M17 4v7M4 20l7-7M9 11l4 4"/></svg>',
    doc: '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 13h6M9 17h6"/></svg>',
  };
  function pathHtml(sk) {
    const top = sk.find((x) => x.proposal);
    if (!top) return "";
    const m = top.target_module ? moduleById(top.target_module) : null;
    const h = top.proposal.hours.theory + top.proposal.hours.practice;
    const steps = [
      ["rank", "#/skills", t("pth1"), t("pth1d", { s: SN(top), n: top.n_employers })],
      ["hours", "#/work", t("pth2"), t("pth2d", { m: m ? mc(m) : "—", h })],
      ["bench", `#/skills/${top.id}`, t("pth3"), t("pth3d", { c: L(top.proposal.criteria).length, v: (top.videos || []).length })],
      ["equip", "#/assistant", t("pth4"), t("pth4d")],
      ["doc", "#/work", t("pth5"), t("pth5d")],
    ];
    return `<section class="sec pth" aria-labelledby="pth-t">
      <header class="sec-head"><p class="eyebrow line">${t("pth_k")}</p>
        <h2 class="display sec-title" id="pth-t"><span class="ln"><i>${t("pth_t")}</i></span></h2>
        <p class="sec-note line">${t("pth_note")}</p></header>
      <ol class="pth-list">${steps.map(([ic, href, a, b], i) => `<li class="line"><a class="pth-step" href="${href}">
        <span class="pth-n">${two(i + 1)}</span><span class="pth-ic">${PI[ic]}</span>
        <span class="pth-a">${esc(a)}</span><span class="pth-b">${esc(b)}</span><span class="pth-go" aria-hidden="true">${IC.arrow || "&rarr;"}</span></a></li>`).join("")}</ol>
    </section>`;
  }
  Object.assign(T.kk, { pth_k: "Жаңарту жолы", pth_t: "Бағдарламаны бес қадаммен жаңарту", pth_note: "Әр қадам сайттың нақты бөлімінде орындалады. Мысал — осы мамандықтың №1 олқылығы.",
    pth1: "Олқылықты таңдау", pth1d: "№1: {s} — {n} жұмыс беруші сұрайды",
    pth2: "Сағатты бөлу", pth2d: "{m} модуліне +{h} сағ.; бюджеттен асса, басқа модульден алу",
    pth3: "Стендтегі тексеру", pth3d: "Дайын тапсырма, {c} бағалау критерийі және {v} оқу видеосы", pth4: "Жабдықты тексеру", pth4d: "Колледжде бар-жоғын белгілеу; жоқ болса — практика базасы немесе симулятор",
    pth5: "Кеңеске құжат", pth5d: "Word: дәлелдер, ұсыныс, сағат, қол қою жолы" });
  Object.assign(T.ru, { pth_k: "Путь обновления", pth_t: "Обновить программу за пять шагов", pth_note: "Каждый шаг выполняется в конкретном разделе сайта. Пример — разрыв №1 этой специальности.",
    pth1: "Выбрать разрыв", pth1d: "№1: {s} — просят {n} работодателей",
    pth2: "Распределить часы", pth2d: "+{h} ч в модуль {m}; если бюджет превышен — взять из другого модуля",
    pth3: "Проверка на стенде", pth3d: "Готовое задание, {c} критериев оценки и {v} учебных видео", pth4: "Проверить оборудование", pth4d: "Отметить, что есть в колледже; если нет — база практики или симулятор",
    pth5: "Документ для совета", pth5d: "Word: доказательства, предложение, часы, строка для подписи" });
  /* ---------- learning videos: thumbnail first, YouTube iframe only after a click ---------- */
  const PLAY = '<svg viewBox="0 0 68 48" aria-hidden="true"><rect width="68" height="48" rx="12" fill="rgba(14,14,17,.78)"/><path d="M27 15v18l16-9z" fill="#fff"/></svg>';
  function videosHtml(s) {
    const vs = s.videos || [];
    if (!vs.length) return "";
    return `<section class="sec vid-sec"><header class="vid-head"><div><p class="eyebrow line">${t("k_vid")}</p><h2 class="display line">${t("vid_title")}</h2></div><p class="vid-note line">${t("vid_note")}</p></header>
      <div class="vid-grid">${vs.map((v) => `<figure class="vid line">
        <button type="button" class="vid-frame" data-yt="${esc(v.id)}" aria-label="${esc(t("vid_play"))}: ${esc(v.title)}">
          <img src="https://i.ytimg.com/vi/${esc(v.id)}/hqdefault.jpg" alt="" loading="lazy" decoding="async" referrerpolicy="no-referrer">
          <span class="vid-play">${PLAY}</span></button>
        <figcaption><span class="vid-lang">${esc(t("vid_lang_" + v.lang))}</span><b>${esc(v.title)}</b><span class="vid-ch">${esc(v.channel)}</span><span class="vid-why">${esc(L(v.note))}</span></figcaption>
      </figure>`).join("")}</div></section>`;
  }
  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest("[data-yt]");
    if (!b) return;
    const f = document.createElement("iframe");
    f.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(b.dataset.yt)}?autoplay=1&rel=0`;
    f.title = b.getAttribute("aria-label") || "YouTube";
    f.allow = "autoplay; encrypted-media; picture-in-picture; fullscreen";
    f.allowFullscreen = true;
    f.className = "vid-iframe";
    f.referrerPolicy = "strict-origin-when-cross-origin";
    b.replaceWith(f);
  });
  Object.assign(T.kk, { k_vid: "Оқу видеолары", vid_title: "Іс жүзінде қалай көрінеді", vid_note: "Сыртқы YouTube видеолары, оларды Көпір жасаған жоқ. Сабаққа қосымша материал ретінде ұсынылады; алдын ала қарап шығыңыз.", vid_play: "Видеоны ашу", vid_lang_ru: "орысша", vid_lang_en: "ағылшынша", vid_lang_kk: "қазақша", vid_md: "Оқу видеолары" });
  Object.assign(T.ru, { k_vid: "Учебные видео", vid_title: "Как это выглядит на практике", vid_note: "Внешние видео YouTube, Көпір их не создавал. Предлагаются как дополнительный материал к занятию; просмотрите заранее.", vid_play: "Открыть видео", vid_lang_ru: "на русском", vid_lang_en: "на английском", vid_lang_kk: "на казахском", vid_md: "Учебные видео" });
  Object.assign(T.kk, { fr_k: "Деректер жаңаруы", fr_t: "Деректер қаншалықты жаңа", fr_last: "Вакансиялар жаңартылды", fr_next: "Келесі жаңарту", fr_monthly: "ай сайын, автоматты",
    fr_more: "Әр дереккөз қалай жаңарады", fr_old: "Деректер {d} күн бұрын жаңартылған — автоматты жаңарту өтпеген болуы мүмкін.",
    fr_src: "Дереккөз", fr_how: "Қалай жаңарады", fr_when: "Жиілігі", fr_date: "Соңғы жаңарту", fr_auto: "автоматты", fr_manual: "қолмен",
    cad_monthly: "ай сайын", cad_yearly: "жылына бір рет", cad_academic_year: "оқу жылына бір рет", cad_manual: "қажет болғанда", cad_none: "жаңартылмайды",
    fr_hist: "Жаңарту тарихы", fr_h_date: "Күні", fr_h_found: "Enbek-те табылды", fr_h_count: "Есепке кірді", fr_h_new: "Жаңа", fr_h_gone: "Жабылды", fr_h_gaps: "Олқылықтар (КИПиА · Электр · Өндіру · Өңдеу · Бұрғылау)", fr_h_vid: "Видеолар",
    fr_first: "Бірінші жинақ — салыстыратын алдыңғы ай әлі жоқ.", fr_window: "Вакансия соңғы рет көрінген күннен бастап {n} күн есепке кіреді." });
  Object.assign(T.ru, { fr_k: "Обновление данных", fr_t: "Насколько свежие данные", fr_last: "Вакансии обновлены", fr_next: "Следующее обновление", fr_monthly: "ежемесячно, автоматически",
    fr_more: "Как обновляется каждый источник", fr_old: "Данные обновлены {d} дн. назад — возможно, автоматическое обновление не прошло.",
    fr_src: "Источник", fr_how: "Как обновляется", fr_when: "Частота", fr_date: "Последнее обновление", fr_auto: "автоматически", fr_manual: "вручную",
    cad_monthly: "ежемесячно", cad_yearly: "раз в год", cad_academic_year: "раз в учебный год", cad_manual: "по мере необходимости", cad_none: "не обновляются",
    fr_hist: "История обновлений", fr_h_date: "Дата", fr_h_found: "Найдено на Enbek", fr_h_count: "Учтено", fr_h_new: "Новые", fr_h_gone: "Закрыты", fr_h_gaps: "Пробелы (КИПиА · Электро · Добыча · Переработка · Бурение)", fr_h_vid: "Видео",
    fr_first: "Первый сбор — предыдущего месяца для сравнения пока нет.", fr_window: "Вакансия учитывается {n} дней с последнего дня, когда её видели." });
  Object.assign(T.kk, { nav_work: "Жұмыс үстелі", nav_assist: "Көмекші", hs_city: "Атырау · Жайық", nav_graduates_s: "Түлектер", nav_method_s: "Әдістеме" });
  Object.assign(T.ru, { nav_work: "Рабочий стол", nav_assist: "Помощник", hs_city: "Атырау · Урал", nav_graduates_s: "Выпускники", nav_method_s: "Методика" });
  /* ---------- i18n additions for the Nova layout ---------- */
  Object.assign(T.kk, {
    ab_tag: "Не көрсетеді",
    ab_say: "Атыраудағы {v} вакансия, {e} жұмыс беруші. Олар сұрайтын <b>{n} дағды</b> колледж бағдарламасында жоқ немесе толық емес.",
    ab_photo: "Атыраудағы мұнай-газ барлаушыларына арналған ескерткіш",
    film_lead: "Айналдырыңыз: әр кадр — бір олқылық",
    ill: "иллюстрация", photo: "фото",
    st_t1: "Үш қадам,", st_t2: "және модульге ұсыныс дайын.",
    st1_n: "Мамандықты таңдаңыз", st2_n: "Дәлелді оқыңыз", st3_n: "Ұсынысты алыңыз",
    cta_t: "Бағдарлама мен жұмыстың<br>арасындағы <em>көпір</em>",
    cta_l: "Жұмыс берушілердің нақты сөздері, модульге дайын толықтыру және оқу стендіндегі тексеру — бір жерде.",
    cta_photo: "Атыраудағы Жайық үстіндегі жаяу көпір",
    credits: "Суреттер", credits_note: "Wikimedia Commons, ашық лицензиялар. Кішірейтілген және WebP-ке түрлендірілген.",
    more_t: "Басқа олқылықтар", file_t: "Дағды паспорты", by_vac: "вакансиядан",
    k_lab: "Тексеру", k_crit: "Критерийлер", skills_n: "дағды", gaps_n: "олқылық",
    gr_meta_spec: "мамандығы бойынша (колледж)", made: "Хакатон жобасы, 2026",
  });
  Object.assign(T.ru, {
    ab_tag: "Что показывает",
    ab_say: "{v} вакансий в Атырау, {e} работодателей. <b>{n} навыка</b>, которые они просят, нет в программе колледжа или есть частично.",
    ab_photo: "Памятник первооткрывателям нефти и газа в Атырау",
    film_lead: "Прокрутите: каждый кадр — один разрыв",
    ill: "иллюстрация", photo: "фото",
    st_t1: "Три шага,", st_t2: "и дополнение к модулю готово.",
    st1_n: "Выберите специальность", st2_n: "Прочитайте источники", st3_n: "Заберите предложение",
    cta_t: "Мост между программой<br>и <em>работой</em>",
    cta_l: "Реальные формулировки работодателей, готовое дополнение к модулю и проверка на учебном стенде — в одном месте.",
    cta_photo: "Пешеходный мост через Урал в Атырау",
    credits: "Фотографии", credits_note: "Wikimedia Commons, открытые лицензии. Уменьшены и переведены в WebP.",
    more_t: "Другие разрывы", file_t: "Паспорт навыка", by_vac: "из вакансии",
    k_lab: "Проверка", k_crit: "Критерии", skills_n: "навыков", gaps_n: "разрывов",
    gr_meta_spec: "по специальности (колледж)", made: "Проект хакатона, 2026",
  });

  /* ---------- photographs (Wikimedia Commons, see img/CREDITS.md) ---------- */
  const PH = {
    sunset: { f: "img/jaiyq-sunset.webp", w: 1600, h: 1200, by: "Dor Shabashewitz", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Ja%C3%BD%C4%B1q_River_in_Atyrau.jpg", local: true, alt: { kk: "Атыраудағы Жайық өзені, күн батуы", ru: "Река Жайык (Урал) в Атырау на закате" } },
    bridge: { f: "img/footbridge.webp", w: 1600, h: 1200, by: "IvarT", lic: "CC0", src: "https://commons.wikimedia.org/wiki/File:Atyrau_footbridge_across_Ural_River.jpg", local: true, alt: { kk: "Жайық үстіндегі жаяу көпір, Атырау", ru: "Пешеходный мост через Урал, Атырау" } },
    dusk: { f: "img/pumpjacks-dusk.webp", w: 1600, h: 744, by: "Arne Hückelheim", lic: "CC BY-SA 3.0", src: "https://commons.wikimedia.org/wiki/File:Pumpjacks.JPG", local: false, alt: { kk: "Ымырттағы тербелмелі сорғылар", ru: "Станки-качалки на закате" } },
    jack: { f: "img/pumpjack.webp", w: 1600, h: 1067, by: "Quintin Soloviev", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Oil_pumpjack_in_the_Permian_Basin.jpg", local: false, alt: { kk: "Тербелмелі сорғы, жақын план", ru: "Станок-качалка крупным планом" } },
    kashagan: { f: "img/kashagan.webp", w: 1600, h: 1201, by: "Planet Labs, Inc.", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Kashagan_Oil_Field,_Kazakhstan_by_Planet_Labs.jpg", local: true, alt: { kk: "Қашаған кен орны, спутниктік сурет", ru: "Месторождение Кашаган, спутниковый снимок" } },
    plc: { f: "img/plc.webp", w: 1600, h: 807, by: "Wikimedia Commons", lic: "CC BY-SA 3.0", src: "https://commons.wikimedia.org/wiki/File:Programmable_logic_controller.jpg", local: false, alt: { kk: "Программаланатын логикалық контроллерлер", ru: "Программируемые логические контроллеры" } },
    memorial: { f: "img/geologists-memorial.webp", w: 1280, h: 960, by: "I.musaev.06", lic: "CC0", src: "https://commons.wikimedia.org/wiki/File:Memorial_monument_honoring_geologists_and_oil_and_gas_exploration_pioneers_in_Atyrau,_Kazakhstan.jpg", local: true, alt: { kk: "Атыраудағы геологтарға арналған ескерткіш", ru: "Памятник геологам в Атырау" } },
    city: { f: "img/atyrau-city.webp", w: 1531, h: 1600, by: "Redboston", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Atyrau_2022-10-02.jpg", local: true, alt: { kk: "Атырау қаласы жоғарыдан", ru: "Атырау с высоты" } },
    ctrlship: { f: "img/engine-control-room.webp", w: 1600, h: 900, by: "Larry D. Moore", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Engine_Control_Room_Harmony_of_the_Seas_2026.jpg", local: false, alt: { kk: "Машина бөлімшесінің басқару пульті", ru: "Пульт управления машинным отделением" } },
    sub750: { f: "img/substation-750kv.webp", w: 1600, h: 1200, by: "Novoklimov", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Switchyard_of_electric_substation_750kV.png", local: false, alt: { kk: "750 кВ қосалқы станцияның ашық тарату құрылғысы", ru: "ОРУ подстанции 750 кВ" } },
    subnight: { f: "img/substation-night.webp", w: 1600, h: 1200, by: "Unnerving duck", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Substation_in_V%C3%A4%C3%A4ksy_at_night.jpg", local: false, alt: { kk: "Түнгі қосалқы станция", ru: "Подстанция ночью" } },
    subrail: { f: "img/substation-132kv.webp", w: 1600, h: 1067, by: "Saiphani02", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Electrical_substation_of_railways_in_Vizianagaram.jpg", local: false, alt: { kk: "132/25 кВ тартқыш қосалқы станция", ru: "Тяговая подстанция 132/25 кВ" } },
    subdam: { f: "img/substation-dam.webp", w: 1600, h: 1067, by: "David Ratledge", lic: "CC BY 4.0", src: "https://commons.wikimedia.org/wiki/File:Norris_Dam_Electrical_Substation_-_Norris,_Tennessee_-_March_8,_2015.jpg", local: false, alt: { kk: "Су электр станциясы жанындағы қосалқы станция", ru: "Подстанция у ГЭС" } },
    mangystau: { f: "img/pumpjacks-mangystau.webp", w: 1600, h: 1200, by: "IvarT", lic: "CC0", src: "https://commons.wikimedia.org/wiki/File:Oil_pumps_near_Beki,_Mangystau_Region,_Kasakhstan.jpg", local: true, alt: { kk: "Бекі маңындағы тербелмелі сорғылар, Маңғыстау облысы", ru: "Станки-качалки у Беки, Мангистауская область" } },
    wellhead: { f: "img/wellhead.webp", w: 1600, h: 1200, by: "HartmannValves", lic: "CC BY 3.0", src: "https://commons.wikimedia.org/wiki/File:Wellhead_Bohrlochkopf.JPG", local: false, alt: { kk: "Жоғары қысымды ұңғыма сағасы арматурасы", ru: "Фонтанная арматура высокого давления" } },
    wellheads: { f: "img/wellheads.webp", w: 1600, h: 1280, by: "U.S. Department of Energy", lic: "Public domain", src: "https://commons.wikimedia.org/wiki/File:United_States_Strategic_Petroleum_Reserve_033.jpg", local: false, alt: { kk: "Ұңғыма сағалары және ысырмалар", ru: "Устья скважин и задвижки" } },
    jackcoast: { f: "img/pumpjack-coast.webp", w: 1600, h: 1067, by: "roy.luck", lic: "CC BY 2.0", src: "https://commons.wikimedia.org/wiki/File:Pumpjack_just_off_the_beach.jpg", local: false, alt: { kk: "Теңіз жағасындағы тербелмелі сорғы", ru: "Станок-качалка на побережье" } },
    refbay: { f: "img/refinery-bay.webp", w: 1600, h: 1067, by: "Makubex1985", lic: "CC0", src: "https://commons.wikimedia.org/wiki/File:Petron_Bataan_Refinery_facing_Manila_Bay.jpg", local: false, alt: { kk: "Шығанақ жағасындағы мұнай өңдеу зауыты", ru: "НПЗ на берегу залива" } },
    refmount: { f: "img/refinery-mountain.webp", w: 1600, h: 1188, by: "Walter Siegmund", lic: "CC BY 2.5", src: "https://commons.wikimedia.org/wiki/File:Anacortes_Refinery_31911.JPG", local: false, alt: { kk: "Мұнай өңдеу зауыты, айдауыш колонналар", ru: "НПЗ, ректификационные колонны" } },
    refsea: { f: "img/refinery-shore.webp", w: 1600, h: 1057, by: "Sw257", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Fawley_oil_refinery_viewed_from_Weston_Shore,_Southampton,_12_April_2015.jpg", local: false, alt: { kk: "Теңіз жағасынан көрінетін МӨЗ", ru: "НПЗ, вид с берега" } },
    refcity: { f: "img/refinery-aerial.webp", w: 1600, h: 989, by: "WClarke", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Exxon_Mobil_oil_refinery_-_Baton_Rouge,_Louisiana.jpg", local: false, alt: { kk: "Мұнай өңдеу зауыты жоғарыдан", ru: "НПЗ с высоты" } },
    rigdesert: { f: "img/drill-rig-desert.webp", w: 1600, h: 1200, by: "BLM Nevada", lic: "Public domain", src: "https://commons.wikimedia.org/wiki/File:Pancake_Summit_21-1_002_(34805433973).jpg", local: false, alt: { kk: "Шөлейттегі бұрғылау қондырғысы мен алаң", ru: "Буровая установка и площадка в пустыне" } },
    rigcrew: { f: "img/drill-rig-crew.webp", w: 1600, h: 1200, by: "অজয় দাস", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:Drilling_rig_at_Makum_OCS_under_Oil_India_Limited_01.jpg", local: false, alt: { kk: "Бұрғылау қондырғысы және бригада", ru: "Буровая установка и бригада" } },
    rigfield: { f: "img/drill-rig-field.webp", w: 1600, h: 1068, by: "Achim Lammerts", lic: "CC BY-SA 4.0", src: "https://commons.wikimedia.org/wiki/File:2026-09-10_Geothermie_Insheim_Bohrplatz_Schleidberg_(Z5-10947E)_by_Achim_Lammerts.jpg", local: false, alt: { kk: "Даладағы бұрғылау мұнарасы", ru: "Буровая вышка в поле" } },
  };
  /* Photo plan per specialty: the specialty's own photos come first, then shared ones.
     Within one specialty no photo is used twice (hero, every skill, the overview band, the bench).
     memorial and bridge are kept out: they are fixed on the overview page. */
  const SPEC_POOL = {
    kipia: ["ctrlship", "plc"],
    electro: ["sub750", "subnight", "subrail", "subdam"],
    production: ["mangystau", "wellhead", "wellheads", "jackcoast", "jack", "dusk"],
    refining: ["refbay", "refmount", "refsea", "refcity"],
    drilling: ["rigdesert", "rigcrew", "rigfield"],
  };
  const SKILL_PH = { ctrl_diag: "plc", english: "kashagan", safety: "jack" };
  const SHARED = ["kashagan", "jack", "dusk", "city", "sunset"];
  const NEAR = { kipia: ["refining", "production"], electro: ["kipia"], production: ["drilling", "refining"], refining: ["production", "kipia"], drilling: ["production"] };
  let PLAN = null, PLAN_KEY = "";
  const photoPlan = () => {
    if (PLAN && PLAN_KEY === state.spec) return PLAN;
    const own = SPEC_POOL[state.spec] || [];
    const near = NEAR[state.spec] || [];
    const rest = [...near.flatMap((k) => SPEC_POOL[k]), ...SHARED, ...Object.keys(SPEC_POOL).filter((k) => k !== state.spec && !near.includes(k)).flatMap((k) => SPEC_POOL[k])];
    const order = [...new Set([...own, ...rest])], used = new Set();
    const take = (pref) => { const k = pref && !used.has(pref) ? pref : order.find((x) => !used.has(x)) || "jack"; used.add(k); return k; };
    const hero = take(own[0]), sk = {};
    skills().forEach((s) => { sk[s.id] = take(SKILL_PH[s.id]); });
    PLAN = { hero, skills: sk, band: take(), bench: take(), work: hero }; PLAN_KEY = state.spec;
    return PLAN;
  };
  const phOf = (id) => photoPlan().skills[id] || "jack";
  const img = (k, extra = "", eager = false) => { const p = PH[k]; return `<img src="${p.f}" width="${p.w}" height="${p.h}" alt="${esc(L(p.alt))}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} ${extra}>`; };
  const creditTxt = (k) => { const p = PH[k]; return `${p.local ? "" : t("ill") + " · "}${t("photo")}: ${esc(p.by)}, ${esc(p.lic)}`; };
  const credit = (k) => `<a class="credit" href="${PH[k].src}" target="_blank" rel="noopener noreferrer">${creditTxt(k)}</a>`;

  /* ---------- small parts ---------- */
  const SN = (s) => L(s.short || s.name);
  const st = (s) => `<span class="st st--${s}">${esc(t("st_" + s))}</span>`;
  const prov = (p) => `<span class="st st--${p === "real" ? "real" : "synthetic"}">${esc(t(p === "real" ? "prov_real" : "prov_synth"))}</span>`;
  const hrs = () => (state.lang === "kk" ? "сағ." : "ч.");
  const two = (n) => String(n).padStart(2, "0");
  const quoteOf = (s) => {
    const pool = s.mentions.filter((x) => !x.duplicate && x.provenance === "real");
    const m = pool.filter((x) => x.text.length <= 160).sort((a, b) => b.text.length - a.text.length)[0] || pool[0] || s.mentions[0];
    if (!m) return { text: "", employer: "" };
    return { text: m.text.length > 150 ? m.text.slice(0, 148) + "…" : m.text, employer: m.employer };
  };
  const dots = (s) => {
    const synth = s.n_employers - s.n_employers_real;
    return `<span class="dots" aria-label="${esc(t("d_employers"))}: ${s.n_employers}, ${esc(t("real_of", { n: s.n_employers_real }))}">${'<i class="dot"></i>'.repeat(s.n_employers_real)}${'<i class="dot dot--s"></i>'.repeat(synth)}<span class="dots__n">${s.n_employers}</span></span>`;
  };
  const specShort = (id) => { const s = D.specialties.find((x) => x.id === id); return s ? L(s.short || s.name) : id; };
  const specLabel = () => `${esc(spec().code)} ${esc(specShort(spec().id))}`;

  function ixList(list) {
    return `<div class="ix-head"><span>№</span><span>${t("col_skill")}</span><span>${t("col_emp")}</span><span>${t("col_status")}</span><span>${t("col_prio")}</span></div>
      <ol class="ix">${list.map((s) => `<li><a class="ix-row ${s.coverage.status !== "covered" ? "is-hot" : ""}" href="#/skills/${s.id}" data-cursor="open">
        <span class="ix-n">${two(s.rank)}</span>
        <span class="ix-name">${esc(SN(s))}<small>${esc(L(s.name))}</small></span>
        ${dots(s)}<span>${st(s.coverage.status)}</span><span class="ix-p num">${fmtP(s.priority)}</span></a></li>`).join("")}</ol>
      <div class="legend"><span><i class="dot"></i>${t("lg_real")}</span><span><i class="dot dot--s"></i>${t("lg_synth")}</span><span>${t("lg_prio")}</span></div>`;
  }

  function rsHero({ ph, crumb, eyebrow, lede, title, meta }) {
    return `<section class="rs-hero" data-dark>
      <figure class="rs-plate">${img(ph, "", true)}</figure><span class="rs-plate-shade"></span>
      ${crumb ? `<a class="rs-crumb no-print" href="${crumb[0]}">${IC.back} ${esc(crumb[1])}</a>` : ""}
      <div class="rs-intro on-dark"><p class="eyebrow">${eyebrow}</p>${lede ? `<p class="rs-lede">${lede}</p>` : ""}</div>
      <h1 class="rs-name">${title}</h1>
      ${meta ? `<div class="rs-meta on-dark">${meta}</div>` : ""}
      ${credit(ph)}
    </section>`;
  }
  const kv = (n, label) => `<span class="kv"><b class="num">${n}</b>${esc(label)}</span>`;

  function footer() {
    return `<footer class="foot2">
      <div class="f2-top">
        <div><h2 class="f2-title">${esc(t("tagline"))}</h2><p class="f2-note">${esc(t("footer"))}</p></div>
        <details class="f2-credits"><summary>${t("credits")}</summary><p>${t("credits_note")}</p>
          <ul>${Object.keys(PH).map((k) => `<li><a href="${PH[k].src}" target="_blank" rel="noopener noreferrer">${esc(L(PH[k].alt))}</a> — ${esc(PH[k].by)}, ${esc(PH[k].lic)}${PH[k].local ? "" : ` (${t("ill")})`}</li>`).join("")}</ul></details>
      </div>
      <div class="f2-base"><span>${esc(t("made"))}</span><a class="f2-mark" href="#/overview" data-cursor="top">Көпір</a>
        <nav class="f2-links" aria-label="footer"><a href="#/skills">${t("nav_skills")}</a><a href="#/modules">${t("nav_modules")}</a><a href="#/method">${t("nav_method")}</a></nav></div>
    </footer>`;
  }


  /* ---------- data freshness (data/sources.json + data/updates.json, written by scripts/update_monthly.py) ---------- */
  const daysSince = (iso) => Math.floor((Date.now() - new Date(iso + "T00:00:00").getTime()) / 864e5);
  const nextMonthly = (iso) => { const d = new Date(iso + "T00:00:00"); return new Date(d.getFullYear(), d.getMonth() + 1, 1); };
  const isoOf = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
  function freshStrip() {
    const last = D.generated, age = daysSince(last), late = age > 40;
    return `<section class="fresh ${late ? "is-late" : ""}" aria-label="${esc(t("fr_k"))}"><div class="fr-row line">
      <span class="fr-dot" aria-hidden="true"></span>
      <span><small>${t("fr_last")}</small><b>${fmtDate(last)}</b></span>
      <span><small>${t("fr_next")}</small><b>${fmtDate(isoOf(nextMonthly(last)))}</b></span>
      <span><small>${t("fr_when")}</small><b>${t("fr_monthly")}</b></span>
      <a class="fr-more" href="#/method">${t("fr_more")} ${IC.arrow}</a></div>
      ${late ? `<p class="fr-warn line">${esc(t("fr_old", { d: age }))}</p>` : ""}</section>`;
  }
  function freshBlock() {
    const src = D.sources || [], up = D.updates || [], order = ["kipia", "electro", "production", "refining", "drilling"];
    const lastOf = (x) => x.last || (x.auto ? (x.id === "videos" ? (up.length ? up[up.length - 1].date : D.generated) : D.generated) : null);
    const gaps = (u) => order.map((k) => { const v = u.per_spec[k] ? u.per_spec[k].gaps : "—"; const c = u.changes && u.changes[k] ? u.changes[k].gaps : 0; return `${v}${c ? `<sup class="${c > 0 ? "is-up" : "is-down"}">${c > 0 ? "+" : ""}${c}</sup>` : ""}`; }).join(" · ");
    return `<div><table class="line"><thead><tr><th scope="col">${t("fr_src")}</th><th scope="col">${t("fr_when")}</th><th scope="col">${t("fr_date")}</th></tr></thead><tbody>
        ${src.map((x) => `<tr><td><b>${esc(L(x.name))}</b><br><span class="small muted">${esc(L(x.how))}</span></td><td>${t("cad_" + x.cadence)}${x.cadence !== "none" ? `<br><span class="small muted">${x.auto ? t("fr_auto") : t("fr_manual")}</span>` : ""}</td><td>${lastOf(x) ? fmtDate(lastOf(x)) : "—"}</td></tr>`).join("")}
      </tbody></table>
      <h3 class="line" style="margin-top:34px">${t("fr_hist")}</h3>
      <table class="line"><thead><tr><th scope="col">${t("fr_h_date")}</th><th scope="col">${t("fr_h_found")}</th><th scope="col">${t("fr_h_count")}</th><th scope="col">${t("fr_h_new")}</th><th scope="col">${t("fr_h_gone")}</th><th scope="col">${t("fr_h_gaps")}</th></tr></thead><tbody>
        ${up.slice().reverse().map((u) => `<tr><td>${fmtDate(u.date)}</td><td>${u.enbek_found}</td><td>${u.enbek_counted}</td><td>${u.new ?? "—"}</td><td>${u.gone ?? "—"}</td><td>${gaps(u)}</td></tr>`).join("")}
      </tbody></table>
      ${up.length < 2 ? `<p class="small muted line">${t("fr_first")}</p>` : ""}
      <p class="small muted line">${esc(t("fr_window", { n: D.method.window_days || 180 }))}</p></div>`;
  }

  /* ---------- overview ---------- */
  function viewOverview() {
    const all = vacs(), uniq = uniqVacs(), sk = skills();
    const emps = new Set(uniq.map((v) => v.employer)), empsReal = new Set(uniq.filter((v) => v.provenance === "real").map((v) => v.employer));
    const gapsList = sk.filter((s) => s.coverage.status !== "covered").slice(0, 3);
    const ctaHref = gapsList.length ? `#/skills/${gapsList[0].id}` : "#/skills";
    const nGap = sk.filter((s) => s.coverage.status === "gap").length, nPart = sk.filter((s) => s.coverage.status === "partial").length;
    const targets = {};
    sk.filter((s) => s.target_module && s.coverage.status !== "covered").forEach((s) => { (targets[s.target_module] = targets[s.target_module] || []).push(s); });
    const multi = Object.entries(targets).sort((a, b) => b[1].length - a[1].length)[0];
    const ms = moduleStats(collegeData());
    const filmPh = gapsList.map((s) => phOf(s.id));
    const realU = uniq.filter((v) => v.provenance === "real").length;

    return `
    <section class="hero" data-dark>
      <div class="hero-stage" id="heroStage">
        <div class="hero-layer hero-scene"><div class="hs hs-a">${img("sunset", "", true)}</div><div class="hs hs-b">${img(photoPlan().hero, "", true)}</div></div>
        <span class="hero-glow"></span>
        <div class="hero-mark" aria-hidden="true"><svg viewBox="0 0 1000 250" preserveAspectRatio="xMidYMin meet"><text x="0" y="214" textLength="1000" lengthAdjust="spacing">КӨПІР</text></svg></div>
        <span class="hero-shade"></span>
        <span class="hs-cr hs-a">${credit("sunset")}</span><span class="hs-cr hs-b">${credit(photoPlan().hero)}</span>
        <p class="hs-tags" aria-hidden="true"><span class="hs-a">${esc(t("hs_city"))}</span><span class="hs-b">${esc(specShort(spec().id))}</span></p>
      </div>
      <div class="hero-frame on-dark">
        <div class="hn-statement"><p class="eyebrow">${esc(t("region"))}<em>/</em>${specLabel()}</p><h1>${t("hero_title")}</h1><p>${t("hero_lead")}</p></div>
        <div class="hn-pill"><a class="btn btn-light" href="${ctaHref}" data-cursor="open">${t("hero_cta")} ${IC.arrow}</a>
          <a class="btn btn-ghost" href="#/graduates">${t("nav_graduates")}</a></div>
      </div>
    </section>

    <section class="about">
      <div class="ab-side"><p class="eyebrow line">${t("ab_tag")}</p>
        <figure class="ab-photo" data-wipe>${img("memorial", 'data-par="6"')}</figure>
        <p class="small muted line" style="margin:0;max-width:420px">${esc(t("ab_photo"))} · <a href="${PH.memorial.src}" target="_blank" rel="noopener noreferrer">${creditTxt("memorial")}</a></p></div>
      <h2 class="display ab-say" data-fill>${t("ab_say", { v: uniq.length, e: emps.size, n: nGap + nPart })}</h2>
      <dl class="ab-rows">
        <div class="ab-row line"><dt><b class="num">${uniq.length}</b>${t("kpi_uniq")}</dt><dd><span>${esc(t("split", { r: realU, s: uniq.length - realU }))}</span><span>${esc(t("kpi_uniq_note", { n: all.length - uniq.length }))}</span></dd></div>
        <div class="ab-row line"><dt><b class="num">${emps.size}</b>${t("kpi_emp")}</dt><dd><span>${esc(t("real_of", { n: empsReal.size }))}</span><span>${esc(t("emp_rule"))}</span></dd></div>
        <div class="ab-row line"><dt><b class="num">${nGap + nPart}</b>${t("kpi_gaps")}</dt><dd><span>${esc(t("gaps_split", { g: nGap, p: nPart }))}</span><span>${t("gaps_lead")}</span></dd></div>
      </dl>
    </section>

    ${gapsList.length ? `    <section class="film" data-dark aria-label="${esc(t("gaps_title"))}">
      <div class="fl-stage on-dark">
        ${gapsList.map((s, i) => `<div class="fl-shot ${i === 0 ? "is-on" : ""}">${img(filmPh[i])}</div>`).join("")}
        <span class="fl-shade"></span>
        <div class="fl-head"><p class="eyebrow">${t("k_where")}</p><p class="t">${t("gaps_title")} · ${t("film_lead")}</p></div>
        <div class="fl-ticks" aria-hidden="true">${gapsList.map((_, i) => `<span class="${i === 0 ? "is-on" : ""}">${two(i + 1)}</span>`).join("")}</div>
        <div class="fl-caps">${gapsList.map((s, i) => { const q = quoteOf(s); return `<article class="fl-cap ${i === 0 ? "is-on" : ""}">
          <p class="k"><span>${two(i + 1)} — ${esc(t("has_gap"))}</span>${st(s.coverage.status)}</p>
          <h3 class="v">${esc(SN(s))}</h3>
          ${q.text ? `<p class="fq">«${esc(q.text)}» <span class="small" style="opacity:.7">— ${esc(q.employer)}</span></p>` : ""}
          <p class="meta"><b class="num">${s.n_employers}</b>${t("emp_ask")}${s.n_reviews ? ` · ${esc(t("top_reviews", { n: s.n_reviews }))}` : ""}</p>
          <div class="btn-row"><a class="btn btn-light" href="#/skills/${s.id}" data-cursor="open">${t("see_ev")} ${IC.arrow}</a>
            <a class="small" style="opacity:.6;font-size:11px" href="${PH[filmPh[i]].src}" target="_blank" rel="noopener noreferrer">${creditTxt(filmPh[i])}</a></div>
        </article>`; }).join("")}</div>
        <div class="fl-bar" aria-hidden="true"><i></i></div>
      </div>
    </section>` : ""}

    <section class="sec">
      <header class="sec-head"><p class="eyebrow line">${t("k_all")}</p>
        <h2 class="display sec-title"><span class="ln"><i>${t("rank_title")}</i></span></h2>
        <p class="sec-note line">${t("sk_lead_short")} <a href="#/method">${t("how_calc")}</a></p></header>
      <div class="sec-body">${ixList(sk)}</div>
    </section>

    ${freshStrip()}

    ${pathHtml(sk)}

    ${multi ? `<section class="band" data-dark>
      <figure class="band-shot">${img(photoPlan().band)}</figure>
      <div class="band-grid on-dark">
        <div class="band-code line">${esc(mc(moduleById(multi[0])))}</div>
        <div><p class="eyebrow line">${t("k_do")}</p>
          <h2 class="display line">${esc(t("act_title", { n: multi[1].length, m: L(moduleById(multi[0]).name) }))}</h2>
          <ul class="line">${multi[1].map((s) => `<li>${esc(SN(s))}</li>`).join("")}</ul>
          ${ms[multi[0]] ? `<p class="note line">${esc(t("act_grade", { g: ms[multi[0]].avg }))}</p>` : ""}</div>
        <a class="btn btn-light line" href="#/modules" data-cursor="open">${t("open_module")} ${IC.arrow}</a>
      </div>
      ${credit(photoPlan().band)}
    </section>` : ""}

    <section class="steps">
      <header class="sp-head"><h2 class="display sp-title"><span class="ln"><i>${t("st_t1")}</i></span><span class="ln"><i class="sp-dim">${t("st_t2")}</i></span></h2>
        <a class="btn btn-ghost line" href="#/method">${t("how_calc")}</a></header>
      <ol class="sp-row">${[1, 2, 3].map((i) => `<li class="sp-step"><i class="sp-rule" aria-hidden="true"></i><span class="sp-n">${two(i)}</span><h3 class="sp-name">${t("st" + i + "_n")}</h3><p class="sp-body">${t("step" + i)}</p></li>`).join("")}</ol>
    </section>

    <section class="cta2">
      <h2 class="display c2-title line">${t("cta_t")}</h2>
      <p class="c2-lede line">${t("cta_l")}</p>
      <div class="btn-row line" style="justify-content:center"><a class="btn" href="${ctaHref}" data-cursor="open">${t("hero_cta")} ${IC.arrow}</a><a class="btn btn-ghost" href="#/modules">${t("nav_modules")}</a></div>
      <figure class="c2-shot">${img("bridge", 'data-par="6"')}${credit("bridge")}</figure>
    </section>`;
  }

  /* ---------- skills ---------- */
  function viewSkills() {
    const sk = skills();
    const nGap = sk.filter((s) => s.coverage.status === "gap").length, nPart = sk.filter((s) => s.coverage.status === "partial").length;
    return rsHero({ ph: photoPlan().hero, eyebrow: `${esc(t("region"))}<em>/</em>${specLabel()}`, lede: esc(t("sk_lead_short")), title: esc(t("sk_title")),
      meta: kv(sk.length, t("skills_n")) + kv(nGap, t("st_gap")) + kv(nPart, t("st_partial")) }) +
      `<section class="sec"><div class="sec-body" style="padding-top:clamp(70px,11vh,130px)">${ixList(sk)}</div></section>`;
  }

  /* ---------- one skill ---------- */
  function viewSkill(id) {
    const s = D.skills.find((x) => x.id === id);
    if (!s) return viewSkills();
    if (s.specialty !== state.spec) { state.spec = s.specialty; syncSpecSelect(); }
    const byVac = {};
    s.mentions.filter((m) => !m.duplicate).forEach((m) => { (byVac[m.vacancy] = byVac[m.vacancy] || []).push(m.text); });
    const dupVacs = s.duplicate_vacancies.map(vacById);
    const f = D.method.gap_factor[s.coverage.status];
    const p = s.proposal, mod = p && p.module_hint ? moduleById(p.module_hint) : null;
    const relIds = new Set(s.coverage.related.map((r) => r.outcome)), covIds = new Set(s.coverage.covered_by.map((r) => r.outcome));
    const outcomeOf = (oid) => { for (const m of D.modules) { const o = m.outcomes.find((x) => x.id === oid); if (o) return { m, o }; } return null; };
    const outcomeText = (oid) => { const r = outcomeOf(oid); return r ? L(r.o) : ""; };
    const outcomeCode = (oid) => { const r = outcomeOf(oid); return r ? `${mc(r.m)} · ${oc(r.o)}` : oid; };
    const realV = s.vacancies.filter((v) => vacById(v).provenance === "real").length;
    const evEntries = Object.entries(byVac).sort((x, y) => (vacById(x[0]).provenance === "real" ? 0 : 1) - (vacById(y[0]).provenance === "real" ? 0 : 1));
    const ph = phOf(s.id), q = quoteOf(s);
    const others = skills().filter((x) => x.id !== s.id).sort((a, b) => (a.coverage.status === "covered") - (b.coverage.status === "covered") || a.rank - b.rank).slice(0, 3);

    return rsHero({ ph, crumb: ["#/skills", t("back_skills")], eyebrow: `#${two(s.rank)}<em>/</em>${esc(spec().code)}<em>/</em>${st(s.coverage.status)}`, lede: esc(L(s.name)), title: esc(SN(s)),
        meta: kv(s.n_employers, `${t("d_employers")} · ${t("real_of", { n: s.n_employers_real })}`) + kv(s.vacancies.length, `${t("d_vacancies")} · ${t("real_of", { n: realV })}`) + kv(s.n_reviews, t("d_reviews")) + kv(fmtP(s.priority), t("col_prio")) }) + `

      ${q.text ? `<section class="rs-say"><p class="eyebrow line">${t("k_said")}</p>
        <div><h2 class="display rs-statement line">${esc(q.text)}</h2><p class="muted line">— ${esc(q.employer)}, ${t("by_vac")}</p></div></section>` : ""}

      <section class="rs-split">
        <div><p class="eyebrow line">${t("k_said")}</p><h2 class="display blk-title line">${t("ev_title")}</h2>
          <p class="note line" style="margin-bottom:18px">${t("ev_lead")}</p>
          <ul class="ev">${evEntries.map(([vid, texts]) => { const v = vacById(vid); return `<li class="line">
            <div class="ev-top"><span class="ev-emp">${esc(v.employer)}</span>
              <span class="btn-row" style="gap:14px">${prov(v.provenance)}${v.url ? `<a class="ev-src" href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${v.source === "hh.kz" ? "hh.kz" : "Enbek.kz"} ${IC.ext}</a>` : ""}</span></div>
            <div class="ev-sub">«${esc(v.title)}»${v.district ? ` · ${esc(v.district)}` : ""}${v.published ? ` · ${esc(v.published)}` : ""}${v.url ? "" : ` · ${t("demo_vac")}`}</div>
            ${[...new Set(texts)].map((x) => `<p class="q">${hl(x, s.highlight)}</p>`).join("")}</li>`; }).join("")}</ul>
          ${dupVacs.length ? `<details class="more"><summary>${t("dup_title", { n: dupVacs.length })}</summary><div>
            ${dupVacs.map((v) => `<p class="small muted" style="margin:0">${esc(t("dup_txt", { a: `«${v.title}» (${v.id})`, b: v.duplicate_of, s: Math.round((v.dup_similarity || 1) * 100) }))}</p>`).join("")}</div></details>` : ""}
          ${s.review_mentions.length ? `<details class="more"><summary>${t("rev_title")} (${s.review_mentions.length}) · ${t("prov_synth")}</summary><div>
            ${s.review_mentions.map((r) => `<p class="q">${hl(r.text, s.highlight)}<span class="q-by">— ${esc(r.org)}</span></p>`).join("")}</div></details>` : ""}
        </div>
        <aside class="side">
          <div class="line"><p class="eyebrow">${t("k_prog")}</p><h3>${t("cov_title")}</h3>
            ${s.coverage.covered_by.length ? `<p class="small muted">${t("cov_covered")}</p><ul class="outs">${[...covIds].map((o) => `<li><code>${esc(outcomeCode(o))}</code><span>${esc(outcomeText(o))}</span></li>`).join("")}</ul>` : ""}
            ${!s.coverage.covered_by.length && s.coverage.related.length ? `<p class="small muted">${t("cov_related")}</p><ul class="outs">${[...relIds].map((o) => `<li class="is-rel"><code>${esc(outcomeCode(o))}</code><span>${esc(outcomeText(o))}</span></li>`).join("")}</ul>` : ""}
            ${s.coverage.status === "gap" && !s.coverage.related.length ? `<p class="small">${t("cov_gap")}</p>` : ""}</div>
          <div class="line"><h3>${t("merged_title")}</h3><p class="small muted">${t("merged_terms")}</p>
            <div class="terms">${s.terms.map((x) => `<span class="term">${esc(x)}</span>`).join("")}</div></div>
          <details class="more line"><summary>${t("why_title")}</summary><div><p class="small" style="margin:0">${esc(t("why_txt", { e: s.n_employers, r: s.n_reviews, f: fmtP(f), s: t("st_" + s.coverage.status), p: fmtP(s.priority) }))}</p></div></details>
        </aside>
      </section>

      ${!p ? `<section class="rs-say"><p class="eyebrow">${t("k_do")}</p><p class="lede">${t("no_prop")}</p></section>` : `
      <section class="sec sec--white"><div class="ba">
        <div class="ba-head"><div><p class="eyebrow line">${t("k_do")}</p><h2 class="display line">${t("prop_title")}</h2></div>
          <p class="line" style="margin:0"><strong>${mod ? `${esc(mc(mod))} «${esc(L(mod.name))}»` : t("prop_general")}</strong>${mod ? ` · ${mod.hours} ${hrs()}` : ""} · ${esc(t("hours", { t: p.hours.theory, p: p.hours.practice }))}</p></div>
        <div class="before line"><h3>${t("before")}</h3><ul class="outs">${mod ? mod.outcomes.map((o) => `<li class="${relIds.has(o.id) ? "is-rel" : ""}"><code>${oc(o)}</code><span>${esc(L(o))}</span></li>`).join("") : "<li><code>—</code><span>—</span></li>"}</ul></div>
        <div class="after line"><h3>${t("after")}</h3><ul class="outs">${mod ? mod.outcomes.map((o) => `<li><code>${oc(o)}</code><span>${esc(L(o))}</span></li>`).join("") : ""}
          <li class="is-new"><code>${t("new_outcome")}</code><span>${esc(L(p.outcome))}</span></li></ul></div>
      </div></section>

      <section class="bench" data-dark>
        <figure class="bench-shot">${img(photoPlan().bench)}</figure>
        <div class="on-dark"><p class="eyebrow line">${t("k_lab")}</p><h2 class="display line">${t("lab_title")}</h2><p class="line">${esc(L(p.lab_task))}</p>
          <p class="eyebrow line" style="margin-top:34px">${t("topics")}</p><ul class="topics">${L(p.topics).map((x) => `<li class="line">${esc(x)}</li>`).join("")}</ul></div>
        <div class="on-dark"><p class="eyebrow line">${t("k_crit")}</p><h2 class="display line">${t("criteria")}</h2><ol class="check">${L(p.criteria).map((x) => `<li class="line">${esc(x)}</li>`).join("")}</ol></div>
      </section>
      ${videosHtml(s)}

      <section class="rs-specs">
        <div class="rs-specs-l"><p class="eyebrow line">${t("file_t")}</p>
          <div class="btn-row no-print line"><button type="button" class="btn" data-act="md" data-id="${s.id}">${IC.download}${t("download_md")}</button>
            <button type="button" class="btn btn-ghost" data-act="print">${IC.print}${t("print")}</button></div></div>
        <dl class="rs-table">${[[t("prop_module"), mod ? mc(mod) : "—"], [t("col_status"), t("st_" + s.coverage.status)], [t("d_employers"), s.n_employers], [t("real_of", { n: "" }).replace(/[:\s]+$/, ""), s.n_employers_real], [t("d_vacancies"), s.vacancies.length], [t("d_reviews"), s.n_reviews], [t("col_prio"), fmtP(s.priority)], [t("hours", { t: "", p: "" }).split(":")[0], `${p.hours.theory} + ${p.hours.practice}`]]
          .map(([a, b]) => `<div class="rs-row line"><dt>${esc(a)}</dt><dd class="num">${esc(b)}</dd></div>`).join("")}</dl>
      </section>`}

      <section class="rs-more">
        <header class="rs-more-head"><h2 class="display rs-more-title line">${t("more_t")}</h2><a class="btn btn-ghost line" href="#/skills">${t("see_all")}</a></header>
        <div class="rs-more-grid">${others.map((o) => { const k = phOf(o.id); return `<a class="rs-card" href="#/skills/${o.id}" data-cursor="open">
          <span class="rs-card-shot">${img(k)}</span><span class="rs-card-veil" aria-hidden="true"></span>
          <span class="rs-card-n">${two(o.rank)}</span>
          <span class="rs-card-copy on-dark">${st(o.coverage.status)}<span class="rs-card-name">${esc(SN(o))}</span><span class="rs-card-place">${o.n_employers}${esc(t("emp_ask"))}</span></span></a>`; }).join("")}</div>
      </section>`;
  }

  /* ---------- modules ---------- */
  function viewModules() {
    const ms = moduleStats(collegeData());
    const sk = skills().filter((s) => s.target_module && s.proposal);
    return `<header class="ph"><p class="eyebrow line">${esc(t("region"))}<em>/</em>${specLabel()}</p>
        <h1 class="display"><span class="ln"><i>${t("mod_title")}</i></span></h1>
        <p class="lede line">${t("mod_lead")}</p><p class="note line">${esc(L(spec().college_note))}</p></header>
      <section class="sec-body">${modules().map((m) => { const props = sk.filter((s) => s.target_module === m.id); const sc = ms[m.id];
        return `<section class="mod" aria-labelledby="m-${m.id}">
          <div class="line"><div class="mod-id">${esc(mc(m))}</div><div class="mod-name" id="m-${m.id}">${esc(L(m.name))}</div><div class="small muted">${m.hours} ${hrs()}</div>
            ${sc ? `<div class="score"><div class="score-track" role="img" aria-label="${t("mod_avg")}: ${sc.avg}"><div class="score-fill ${sc.avg < 70 ? "is-low" : ""}" style="width:${sc.avg}%" data-grow></div></div>
              <div class="score-txt"><span>${t("mod_avg")} <b class="num">${sc.avg}</b></span><span>${t("mod_low")}: ${sc.low}/${sc.n}</span></div></div>` : ""}</div>
          <div class="line"><h3>${t("before")}</h3><ul class="outs">${m.outcomes.map((o) => `<li><code>${oc(o)}</code><span>${esc(L(o))}</span></li>`).join("")}</ul></div>
          <div class="line"><h3>${t("mod_props")}</h3>
            ${props.length ? props.map((s) => `<div class="prop">${st(s.coverage.status)}<a href="#/skills/${s.id}" data-cursor="open">${esc(SN(s))}</a><p>${esc(L(s.proposal.outcome))}</p></div>`).join("") : `<p class="muted small">${t("mod_none")}</p>`}</div>
        </section>`; }).join("")}</section>`;
  }

  /* ---------- graduates ---------- */
  function viewGraduates() {
    const sd = D.stats, r = sd.region, c = sd.country, cr = sd.region_contingent_row;
    const other = r.graduates - r.employed - r.continued;
    const nat = sd.specialty_national[spec().code];
    const cd = collegeData(), ms = moduleStats(cd);
    const cnt = { specialty: 0, other: 0, study: 0, unemployed: 0 };
    cd.students.forEach((s) => { cnt[s.status] = (cnt[s.status] || 0) + 1; });
    const n = cd.students.length, uniq = uniqVacs().length;
    const gapNames = skills().filter((s) => s.coverage.status !== "covered").slice(0, 2).map((s) => SN(s)).join("; ");
    const mods = modules().map((m) => ({ m, s: ms[m.id] })).filter((x) => x.s);
    const targeted = new Set(skills().filter((s) => s.target_module && s.coverage.status !== "covered").map((s) => s.target_module));
    const weakest = mods.slice().sort((a, b) => a.s.avg - b.s.avg)[0];
    const gpaBy = {};
    cd.students.forEach((s) => { const g = cd.grades.filter((x) => x.student === s.student).map((x) => x.score); if (g.length) (gpaBy[s.status] = gpaBy[s.status] || []).push(g.reduce((a, b) => a + b, 0) / g.length); });
    const rows = [["specialty", "s_spec", "c1"], ["other", "s_other", "c2"], ["study", "s_study", "c3"], ["unemployed", "s_unemp", "c4"]];
    const maxBar = Math.max(uniq, n, 1);
    const src = cd.uploaded ? `<span class="st st--real">${t("gr_uploaded")}</span>` : prov("synthetic");
    const pe = pct(r.employed, r.graduates), pc = pct(r.continued, r.graduates), po = pct(other, r.graduates);
    const ps = pct(cnt.specialty, n);

    return rsHero({ ph: "city", eyebrow: `${esc(t("region"))}<em>/</em>${specLabel()}`, lede: esc(t("gr_lead")), title: esc(t("gr_title")),
        meta: kv(fmt(r.graduates), t("gr_grads")) + kv(fmtP(pe) + "%", t("gr_employed")) + kv(fmtP(ps) + "%", t("gr_meta_spec")) }) + `

      <section class="rs-say"><p class="eyebrow line">${t("dv_title")}</p>
        <div><h2 class="display rs-statement noq line">${esc(t("dv_insight_short", { v: uniq, g: n, s: cnt.specialty, p: fmtP(ps) }))}</h2>
          <p class="muted line">${esc(t("dv_gaps", { gaps: gapNames }))} ${t("dv_note")}</p></div></section>

      <section class="sec">
        <header class="sec-head"><p class="eyebrow line">${t("k_official")}</p><h2 class="display sec-title" style="font-size:clamp(36px,4vw,64px)"><span class="ln"><i>${t("gr_region")}</i></span></h2>${prov("real")}</header>
        <div class="sec-body">
          <div class="big3">
            <div class="bigk line"><b class="num">${fmt(r.graduates)}</b><span>${t("gr_grads")}</span></div>
            <div class="bigk line"><b class="num">${fmt(r.employed)}</b><span>${t("gr_employed")}</span><i>${fmtP(pe)}%</i></div>
            <div class="bigk line"><b class="num">${fmt(r.continued)}</b><span>${t("gr_study")}</span><i>${fmtP(pc)}%</i></div>
          </div>
          <div class="stack" role="img" aria-label="${esc(t("gr_employed"))} ${fmtP(pe)}%, ${esc(t("gr_study"))} ${fmtP(pc)}%, ${esc(t("gr_other"))} ${fmtP(po)}%">
            <span class="c1" style="width:${pe}%" data-grow></span><span class="c3" style="width:${pc}%" data-grow></span><span class="c4" style="width:${po}%" data-grow></span></div>
          <div class="key"><span><i class="c1"></i>${t("gr_employed")} ${fmtP(pe)}%</span><span><i class="c3"></i>${t("gr_study")} ${fmtP(pc)}%</span><span><i class="c4"></i>${t("gr_other")} ${fmtP(po)}%</span><span>${esc(t("gr_country", { p: fmtP(pct(c.employed, c.graduates)) }))}</span></div>
          <p class="note line" style="margin-top:28px"><span>${t("gr_caveat")} ${t("gr_region_src")} <a href="${esc(sd.source_url)}" target="_blank" rel="noopener noreferrer">stat.gov.kz</a>. ${t("gr_students")}: ${fmt(cr[1])} · ${t("gr_admitted")}: ${fmt(cr[3])} · ${t("gr_dropped")}: ${fmt(cr[7])}.${nat ? " " + esc(t("gr_nat_txt", { code: spec().code, name: nat.name, g: fmt(nat.graduated), e: fmt(nat.enrolled), a: fmt(nat.admitted) })) : ""}</span></p>
        </div>
      </section>

      <section class="sec sec--white"><div class="sec-body cols2" style="padding-top:clamp(80px,12vh,140px)">
        <div><p class="eyebrow line">${t("k_grades")}</p><h2 class="display line">${t("dv_title")}</h2>${src}
          <div class="bars" style="margin-top:20px">${[[t("dv_vac"), uniq, ""], [t("dv_grads"), n, ""], [t("dv_spec"), cnt.specialty, "is-low"]].map(([lab, v, cls]) => `
            <div class="barrow line"><span class="lbl">${esc(lab)}</span><div class="track"><div class="fill ${cls}" style="width:${(v / maxBar) * 100}%" data-grow></div></div><span class="v num">${v}</span></div>`).join("")}</div></div>
        <div><p class="eyebrow line">${t("k_grades")}</p><h2 class="display line">${t("gr_college")}</h2>${src}
          <div class="stack" style="margin-top:24px" role="img" aria-label="${rows.map(([k, l]) => `${t(l)} ${cnt[k]}`).join(", ")}">${rows.map(([k, , cls]) => cnt[k] ? `<span class="${cls}" style="width:${pct(cnt[k], n)}%" data-grow></span>` : "").join("")}</div>
          <div class="key">${rows.map(([k, l, cls]) => `<span><i class="${cls}"></i>${t(l)} ${cnt[k]} · ${fmtP(pct(cnt[k], n))}%</span>`).join("")}</div>
          <table style="margin-top:22px"><thead><tr><th scope="col">${t("col_status2")}</th><th scope="col" class="r">${t("col_count")}</th><th scope="col" class="r">${t("col_gpa")}</th></tr></thead>
            <tbody>${rows.map(([k, l]) => gpaBy[k] ? `<tr><td>${t(l)}</td><td class="r num">${gpaBy[k].length}</td><td class="r"><span class="serif num">${Math.round(gpaBy[k].reduce((a, b) => a + b, 0) / gpaBy[k].length)}</span></td></tr>` : "").join("")}</tbody></table></div>
      </div></section>

      <section class="sec">
        <header class="sec-head"><p class="eyebrow line">${t("k_grades")}</p><h2 class="display sec-title" style="font-size:clamp(36px,4vw,64px)"><span class="ln"><i>${t("gpa_title")}</i></span></h2>
          <p class="sec-note line">${t("gpa_lead")} ${src}</p></header>
        <div class="sec-body"><div class="bars">${mods.map(({ m, s }) => `<div class="barrow line"><span class="lbl"><b>${esc(mc(m))}</b>${esc(L(m.name))}${targeted.has(m.id) ? `<br>${st("gap").replace(esc(t("st_gap")), esc(t("has_gap")))}` : ""}</span>
          <div class="track" role="img" aria-label="${esc(mc(m))}: ${s.avg}"><div class="fill ${s.avg < 70 ? "is-low" : ""}" style="width:${s.avg}%" data-grow></div><div class="thr"></div></div><span class="v num">${s.avg}</span></div>`).join("")}</div>
          ${weakest && targeted.has(weakest.m.id) ? `<div class="signal line"><div class="id">${esc(mc(weakest.m))}</div><p>${esc(t("gpa_signal", { m: L(weakest.m.name), g: weakest.s.avg }))}</p></div>` : ""}</div>
      </section>

      <section class="sec sec--white no-print"><div class="sec-body" style="padding-top:clamp(80px,12vh,140px);max-width:980px;margin-left:0">
        <p class="eyebrow line">CSV</p><h2 class="display line" style="font-size:clamp(32px,3vw,50px);margin:12px 0 14px">${t("up_title")}</h2><p class="lede line">${t("up_lead")}</p>
        <div class="upload"><label for="csv" class="small"><strong>CSV</strong></label><input id="csv" type="file" accept=".csv,text/csv"></div>
        <div class="btn-row"><button type="button" class="btn" data-act="template">${IC.download}${t("up_template")}</button>
          ${cd.uploaded ? `<button type="button" class="btn btn-ghost" data-act="reset">${t("up_reset")}</button>` : ""}</div>
        <p id="up-msg" class="small" role="status" aria-live="polite"></p>
      </div></section>`;
  }

  /* ---------- method ---------- */
  function viewMethod() {
    const ex = D.excluded;
    const exCount = ex.reduce((a, v) => { a[v.reason] = (a[v.reason] || 0) + 1; return a; }, {});
    const sources = [
      [t("src_enbek"), "real", `${D.vacancies.filter((v) => v.source === "enbek.kz").length + ex.length} → ${D.vacancies.filter((v) => v.source === "enbek.kz").length}`, "https://www.enbek.kz/ru/search/vacancy?region_id=23"],
      [t("src_hh"), "real", `${D.vacancies.filter((v) => v.source === "hh.kz").length}`, "https://hh.kz/search/vacancy?text=%D0%9A%D0%98%D0%9F%D0%B8%D0%90+%D0%90%D1%82%D1%8B%D1%80%D0%B0%D1%83"],
      [t("src_synth_vac"), "synthetic", `${D.vacancies.filter((v) => v.provenance === "synthetic").length}`, null],
      [t("src_stat"), "real", "2025–2026", D.stats.source_url],
      [t("src_modules"), "synthetic", `${D.modules.length}`, null],
      [t("src_reviews"), "synthetic", `${D.reviews.length}`, null],
      [t("src_college"), "synthetic", `${D.college_demo.students.length}`, null],
    ];
    return `<header class="ph"><p class="eyebrow line">${esc(t("region"))}</p><h1 class="display"><span class="ln"><i>${t("me_title")}</i></span></h1><p class="lede line">${t("me_lead")}</p></header>
      <div class="sec-body meth">
        <section class="meth-block"><div><p class="eyebrow line">01</p><h2 class="display line">${t("me_sources")}</h2></div>
          <table class="line"><tbody>${sources.map(([nm, p, c, u]) => `<tr><td>${u ? `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(nm)}</a>` : esc(nm)}</td><td>${prov(p)}</td><td class="r"><span class="serif num">${esc(c)}</span></td></tr>`).join("")}</tbody></table></section>
        <section class="meth-block" id="fresh"><div><p class="eyebrow line">${t("fr_k")}</p><h2 class="display line">${t("fr_t")}</h2></div>${freshBlock()}</section>
        <section class="meth-block"><div><p class="eyebrow line">02</p><h2 class="display line">${t("me_pipeline")}</h2></div>
          <div><ol>${t("pipe").map((x) => `<li class="line">${esc(x)}</li>`).join("")}</ol><p class="note line" style="margin-top:20px">${esc(t("emp_rule"))}</p></div></section>
        <section class="meth-block"><div><p class="eyebrow line">03</p><h2 class="display line">${t("me_limits")}</h2></div>
          <ul class="ml">${t("limits").map((x) => `<li class="line">${esc(x.replace("{date}", fmtDate(D.generated)))}</li>`).join("")}</ul></section>
        <section class="meth-block"><div><p class="eyebrow line">04</p><h2 class="display line">${t("me_excluded")} (${ex.length})</h2></div>
          <div><p class="small muted line">${Object.entries(exCount).map(([k, v]) => `${t("reason_" + k)}: ${v}`).join(" · ")}</p>
          <details class="more"><summary>${t("col_title")}</summary><div><table>
            <thead><tr><th scope="col">${t("col_title")}</th><th scope="col">${t("col_employer")}</th><th scope="col">${t("col_reason")}</th></tr></thead>
            <tbody>${ex.map((v) => `<tr><td><a href="${esc(v.url)}" target="_blank" rel="noopener noreferrer">${esc(v.title)}</a></td><td>${esc(v.employer)}</td><td>${t("reason_" + v.reason)}</td></tr>`).join("")}</tbody></table></div></details></div></section>
        <section class="meth-block"><div><p class="eyebrow line">05</p><h2 class="display line">${t("credits")}</h2></div>
          <div><p class="small muted line">${t("credits_note")}</p><ul class="ml">${Object.keys(PH).map((k) => `<li class="line"><span><a href="${PH[k].src}" target="_blank" rel="noopener noreferrer">${esc(L(PH[k].alt))}</a> — ${esc(PH[k].by)}, ${esc(PH[k].lic)}${PH[k].local ? "" : ` (${t("ill")})`}</span></li>`).join("")}</ul></div></section>
      </div>`;
  }

  /* ---------- shell ---------- */
  function applyStatic() {
    document.documentElement.lang = state.lang;
    document.querySelectorAll("[data-i18n]").forEach((el) => { el.textContent = t(el.dataset.i18n); });
    document.querySelectorAll("[data-lang]").forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.lang === state.lang)));
    $(".skip-link").textContent = t("skip");
    const sel = $("#specialty");
    sel.innerHTML = D.specialties.map((s) => `<option value="${s.id}">${esc(s.code)} · ${specShort(s.id)}</option>`).join("");
    sel.value = state.spec;
    if (window.Motion) window.Motion.labels = state.lang === "kk" ? { open: "Ашу", top: "Басы" } : { open: "Открыть", top: "Наверх" };
  }
  function syncSpecSelect() { $("#specialty").value = state.spec; localStorage.setItem("kopir.spec", state.spec); }

  function render() {
    const parts = (location.hash.replace(/^#\/?/, "") || "overview").split("/");
    const route = parts[0];
    let html;
    if (route === "skills" && parts[1]) html = viewSkill(parts[1]);
    else if (route === "skills") html = viewSkills();
    else if (route === "modules") html = viewModules();
    else if (route === "graduates") html = viewGraduates();
    else if (route === "method") html = viewMethod();
    else if (window.KopirViews && window.KopirViews[route]) html = window.KopirViews[route](parts);
    else html = viewOverview();
    main.innerHTML = html + footer();
    document.querySelectorAll("[data-route]").forEach((a) => {
      if (a.dataset.route === route || (!["skills", "modules", "graduates", "method", ...Object.keys(window.KopirViews || {})].includes(route) && a.dataset.route === "overview")) a.setAttribute("aria-current", "page"); else a.removeAttribute("aria-current");
    });
    const h1 = $("h1", main);
    document.title = (h1 ? h1.textContent.trim() + " — " : "") + "Көпір";
    if (window.KopirAfter) window.KopirAfter(route, parts);
    if (window.Motion) { window.Motion.closeMenu(); window.Motion.page(); }
  }

  document.addEventListener("click", (e) => {
    const langBtn = e.target.closest("[data-lang]");
    if (langBtn) { state.lang = langBtn.dataset.lang; localStorage.setItem("kopir.lang", state.lang); applyStatic(); render(); return; }
    const act = e.target.closest("[data-act]");
    if (!act) return;
    if (act.dataset.act === "md") { const s = D.skills.find((x) => x.id === act.dataset.id); download(`${s.target_module || "proposal"}_${s.id}_${state.lang}.md`, proposalMarkdown(s)); }
    if (act.dataset.act === "print") window.print();
    if (act.dataset.act === "template") {
      const mods = modules().map((m) => m.id);
      download(`college_${state.spec}_template.csv`, ["student,status," + mods.join(","), "ST-01,specialty," + mods.map(() => 75).join(","), "ST-02,other," + mods.map(() => 64).join(",")].join("\n"), "text/csv");
    }
    if (act.dataset.act === "reset") { localStorage.removeItem("kopir.college." + state.spec); render(); }
  });
  document.addEventListener("change", (e) => {
    if (e.target.id === "specialty") { state.spec = e.target.value; syncSpecSelect(); if (/^#\/skills\/./.test(location.hash)) location.hash = "#/skills"; else render(); }
    if (e.target.id === "csv" && e.target.files[0]) {
      const msg = $("#up-msg");
      e.target.files[0].text().then((txt) => {
        try {
          const parsed = parseCSV(txt);
          localStorage.setItem("kopir.college." + state.spec, JSON.stringify(parsed));
          render(); $("#up-msg").textContent = t("up_ok", { n: parsed.students.length });
        } catch (err) { msg.textContent = t("up_err", { e: err.message }); }
      });
    }
  });
  window.addEventListener("hashchange", () => { render(); main.focus({ preventScroll: true }); });

  window.Kopir = { D, state, t, L, esc, fmt, fmtP, pct, IC, spec, skills, modules, moduleById, vacById, mc, oc, st, kv, rsHero, photoPlan, two, hrs, download, toast, render, specLabel, SN, quoteOf, img, credit, PH, T };
  if (window.Motion) window.Motion.boot();
  applyStatic();
  render();
})();

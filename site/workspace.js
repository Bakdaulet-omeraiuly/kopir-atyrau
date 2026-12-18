/* Көпір — methodologist tools: workspace (own program, what-if, scenarios A/B, export),
   assistant (questions -> report, AI text + Q&A), statistics, a worked trace, foreign standards.
   Numbers always come from Engine (the same rules as scripts/build.py); AI only writes text. */
(function () {
  "use strict";
  const V = (window.KopirViews = window.KopirViews || {});
  const K = () => window.Kopir;
  const W = {
    kk: {
      nav_work: "Жұмыс үстелі", nav_assist: "Көмекші",
      w_title: "Жұмыс үстелі", w_lede: "Өз бағдарламаңызды жүктеңіз, оқыту нәтижесін қосып немесе алып тастап, жұмыс берушілер сұранысының қаншасы жабылатынын бірден көріңіз.",
      w_src: "Бағдарлама", w_src_reg: "Тізілімдегі бағдарлама", w_src_syn: "Оқу мысалы", w_src_up: "Жүктелген бағдарлама",
      w_up_csv: "CSV жүктеу", w_up_hint: "Бағандар: module_id, module_name, hours, outcome_id, outcome_text. Ағымдағы бағдарламаны үлгі ретінде жүктеп алып, өңдеп, қайта жүктеуге болады.",
      w_tpl: "Ағымдағы бағдарламаны CSV ретінде алу", w_paste: "Тізілім PDF-інен мәтін қою", w_paste_hint: "PDF-тен «Модульдердің мазмұны» бөлімін көшіріп қойыңыз. «ПМ 3.», «РО 3.1» / «ОН 3.1» жолдары танылады.",
      w_parse: "Мәтінді талдау", w_reset_prog: "Бастапқы бағдарламаға қайту", w_up_ok: "Жүктелді: {m} модуль, {o} оқыту нәтижесі. Кестені тексеріңіз.", w_up_err: "Қате: {e}",
      w_score: "Сұранысты жабу", w_score_note: "Сұранысты жабу = Σ(сұраныс × жабу) / Σ сұраныс. Жабылған = 1, ішінара = 0,5, жоқ = 0. Сұраныс = жұмыс берушілер саны + 0,5 × тәлімгер пікірлері.",
      w_before: "Бастапқы", w_after: "Сценарий", w_budget: "Сағат бюджеті", w_budget_ok: "Бюджет сақталды", w_budget_bad: "Бюджеттен {d} сағ. ауытқу — басқа модульден сағат алыңыз.",
      w_modules: "Модульдер мен оқыту нәтижелері", w_keep: "қалдыру", w_add_ph: "Жаңа оқыту нәтижесі…", w_add: "Қосу", w_hours: "сағ.",
      w_sugg: "Ұсыныстар", w_sugg_lead: "Жабылмаған дағдылар үшін дайын оқыту нәтижелері. Біреуін бір басумен сценарийге қосыңыз.", w_sugg_add: "{m} модуліне қосу", w_added: "қосылды",
      w_changes: "Дағдылар бойынша өзгеріс", w_col_skill: "Дағды", w_col_dem: "Сұраныс", w_col_b: "Бұрын", w_col_a: "Кейін",
      w_scen: "Сценарийлер", w_save_a: "A ретінде сақтау", w_save_b: "B ретінде сақтау", w_load: "Ашу", w_cmp: "A мен B салыстыру", w_empty: "бос", w_saved: "Сақталды",
      w_export: "Өндірістік кеңеске экспорт", w_word: "Word (.doc)", w_md: "Markdown", w_reset: "Сценарийді тазалау",
      w_lang_note: "Салыстыру ережелері негізінен орыс тіліндегі тұжырымдарға жазылған. Қазақша жүктелген мәтінде кейбір дағдылар танылмауы мүмкін — нәтижені өзіңіз тексеріңіз.",
      w_none: "Өзгеріс жоқ.", w_removed: "Алынған", w_new: "Жаңа", w_hours_ch: "Сағат", w_evidence: "Негіздеме (вакансиядан)", w_criteria: "Бағалау критерийлері",
      w_doc_title: "Оқу бағдарламасына өзгерістер ұсынысы", w_doc_sign: "Өндірістік кеңес шешімі: ____________________   Күні: __________",
      a_title: "Методист көмекшісі", a_lede: "Бірнеше сұраққа жауап беріңіз — көмекші бағдарламаңызды жұмыс берушілер талабымен салыстырып, колледждің мүмкіндігіне бейімделген ұсыныс жасайды.",
      a_s1: "Колледж және мамандық", a_s2: "Бағдарлама", a_s3: "Нақтылау сұрақтары", a_s4: "Есеп",
      a_college: "Колледж атауы", a_level: "Біліктілік деңгейі", a_lang: "Оқыту тілі",
      a_prog_uses: "Есеп жұмыс үстеліндегі бағдарлама бойынша жасалады: {m} модуль, {o} оқыту нәтижесі ({src}).", a_prog_go: "Бағдарламаны жүктеу немесе өңдеу",
      a_q_equip: "Колледжде қандай жабдық бар?", a_q_base: "Практика базасы (кәсіпорын) бар ма?", a_q_dual: "Дуалды оқыту жүргізіле ме?", a_q_teach: "Оқытушылар соңғы 3 жылда өндірісте тағылымдамадан өтті ме?",
      a_q_res: "Модульдер арасында қайта бөлуге болатын сағат қоры", a_yes: "Иә", a_no: "Жоқ", a_part: "Ішінара",
      a_build: "Есеп құру", a_cov: "Сұранысты жабу", a_top: "Басты 3 олқылық", a_props: "Ұсыныстар (колледжге бейімделген)",
      a_need_eq: "Тексеру тапсырмасына {e} керек — колледжде жоқ. Балама: практика базасында немесе симуляторда өткізу.", a_eq_ok: "Қажетті жабдық бар.",
      a_hours_from: "Сағатты қайдан алу: {m} модулі — оның нәтижелері сұранысы бар дағдылардың ешқайсысын жаппайды.", a_hours_res: "Қор жеткілікті: {r} сағ. ≥ {n} сағ.", a_hours_short: "Қор жетпейді: {r} сағ. < {n} сағ. Сағатты басқа модульден алу керек.",
      a_teach_note: "Оқытушыларға өндірістік тағылымдама ұсынылады (тақырыбы: {s}).", a_base_note: "Практика базасы жоқ: тексеру тапсырмасы колледж стендінде немесе серіктес кәсіпорынмен келісім бойынша.",
      a_ai: "AI түсіндірме жазу", a_ai_wait: "AI жазып жатыр…", a_ai_off: "AI қосылмаған (серверде OPENAI_API_KEY жоқ). Төмендегі есеп ережелік қозғалтқыштан — ол толық жұмыс істейді.", a_ai_err: "AI қатесі: {e}",
      a_ai_label: "AI мәтіні. Сандар ережелік қозғалтқыштан алынды; әр тұжырымды тексеріңіз.",
      a_qa: "Сұрақ қою", a_qa_ph: "Мысалы: HART бойынша қай жұмыс берушілер не талап етеді?", a_ask: "Сұрау",
      ax_rep: "Есеп", ax_chat: "Сұхбат", ax_lesson: "Сабақ жоспары", ax_more: "Сұрақтарыңыз болса немесе сабақ жоспары керек болса:", a_word: "Есепті Word-қа", a_next: "Келесі", a_prev: "Артқа",
      s_title: "Статистика", s_reg: "Өңірлер: түлектердің жұмысқа орналасуы", s_reg_note: "ТжКБ түлектері, 2025 ж. Жұмысқа орналасқандар түлектер санына шаққанда. Дереккөз: ҰСБ, 14-кесте.",
      s_trend: "Атырау облысы: ТжКБ түлектері, 2020–2025", s_trend_note: "Дереккөз: ҰСБ ашық деректері 3.1.c (1 қазандағы жағдай).",
      s_reg_col: "Атырау облысында осы мамандыққа бағдарлама тіркеген колледждер", s_reg_col_note: "Дереккөз: ТжКБ білім беру бағдарламаларының тізілімі (map.talap.edu.kz). Модульдердің мәтіні тізілімнің ашық бетінде көрсетілмейді.",
      s_nat: "Мамандық бойынша республика деңгейі", s_nat_note: "Бұл республикалық сан. Атырау вакансияларымен бөлуге болмайды: өңірлік бөлініс жарияланбаған.",
      s_vac: "Вакансиялар: аудандар, жалақы, жұмыс берушілер", s_sal: "Жалақы көрсетілген вакансиялар", s_med: "медиана", s_dist: "Аудандар бойынша",
      s_admitted: "қабылданды", s_enrolled: "оқиды", s_graduated: "бітірді",
      tr_title: "Салыстыру қалай жасалады: бір жолдың жолы", tr_lead: "Нақты вакансиядағы бір жолды алып, оның рейтингке дейінгі бүкіл жолын көрсетеміз.",
      tr_1: "Вакансия жолы", tr_2: "Табылған термин", tr_3: "Дағды", tr_4: "Бағдарламадағы оқыту нәтижелері", tr_5: "Мәртебе", tr_6: "Басымдық",
      fs_title: "Халықаралық стандарттар (анықтама)", fs_lead: "Атырау вакансияларының мәтінінде халықаралық стандарттар мен сертификаттар қаншалықты аталатыны. Бұл — анықтама, міндетті талап емес; бағдарламаға қосу туралы шешімді колледж қабылдайды.",
      fs_col: "Стандарт", fs_n: "вакансия", fs_zero: "Нақты вакансияларда аталмайды",
    },
    ru: {
      nav_work: "Рабочий стол", nav_assist: "Помощник",
      w_title: "Рабочий стол", w_lede: "Загрузите свою программу, добавьте или уберите результаты обучения и сразу увидите, какая доля спроса работодателей закрыта.",
      w_src: "Программа", w_src_reg: "Программа из реестра", w_src_syn: "Учебный пример", w_src_up: "Загруженная программа",
      w_up_csv: "Загрузить CSV", w_up_hint: "Столбцы: module_id, module_name, hours, outcome_id, outcome_text. Можно скачать текущую программу как шаблон, отредактировать и загрузить.",
      w_tpl: "Скачать текущую программу в CSV", w_paste: "Вставить текст из PDF реестра", w_paste_hint: "Скопируйте из PDF раздел «Содержание и объём модулей». Распознаются строки «ПМ 3.», «РО 3.1» / «ОН 3.1».",
      w_parse: "Разобрать текст", w_reset_prog: "Вернуть исходную программу", w_up_ok: "Загружено: {m} модулей, {o} результатов обучения. Проверьте таблицу.", w_up_err: "Ошибка: {e}",
      w_score: "Закрытие спроса", w_score_note: "Закрытие спроса = Σ(спрос × закрытие) / Σ спроса. Закрыт = 1, частично = 0,5, нет = 0. Спрос = число работодателей + 0,5 × отзывы наставников.",
      w_before: "Исходно", w_after: "Сценарий", w_budget: "Бюджет часов", w_budget_ok: "Бюджет сохранён", w_budget_bad: "Отклонение от бюджета {d} ч. — возьмите часы из другого модуля.",
      w_modules: "Модули и результаты обучения", w_keep: "оставить", w_add_ph: "Новый результат обучения…", w_add: "Добавить", w_hours: "ч.",
      w_sugg: "Предложения", w_sugg_lead: "Готовые результаты обучения для незакрытых навыков. Добавьте любой в сценарий одним нажатием.", w_sugg_add: "Добавить в {m}", w_added: "добавлено",
      w_changes: "Изменение по навыкам", w_col_skill: "Навык", w_col_dem: "Спрос", w_col_b: "До", w_col_a: "После",
      w_scen: "Сценарии", w_save_a: "Сохранить как A", w_save_b: "Сохранить как B", w_load: "Открыть", w_cmp: "Сравнить A и B", w_empty: "пусто", w_saved: "Сохранено",
      w_export: "Экспорт для Индустриального совета", w_word: "Word (.doc)", w_md: "Markdown", w_reset: "Очистить сценарий",
      w_lang_note: "Правила сравнения написаны в основном под русские формулировки. В загруженном казахском тексте часть навыков может не распознаться — проверьте результат.",
      w_none: "Изменений нет.", w_removed: "Убрано", w_new: "Новое", w_hours_ch: "Часы", w_evidence: "Обоснование (из вакансий)", w_criteria: "Критерии оценки",
      w_doc_title: "Предложение изменений в образовательную программу", w_doc_sign: "Решение Индустриального совета: ____________________   Дата: __________",
      a_title: "Помощник методиста", a_lede: "Ответьте на несколько вопросов — помощник сравнит вашу программу с требованиями работодателей и предложит изменения с учётом возможностей колледжа.",
      a_s1: "Колледж и специальность", a_s2: "Программа", a_s3: "Уточняющие вопросы", a_s4: "Отчёт",
      a_college: "Название колледжа", a_level: "Уровень квалификации", a_lang: "Язык обучения",
      a_prog_uses: "Отчёт строится по программе с рабочего стола: {m} модулей, {o} результатов обучения ({src}).", a_prog_go: "Загрузить или изменить программу",
      a_q_equip: "Какое оборудование есть в колледже?", a_q_base: "Есть ли база практики (предприятие)?", a_q_dual: "Ведётся ли дуальное обучение?", a_q_teach: "Проходили ли преподаватели стажировку на производстве за последние 3 года?",
      a_q_res: "Резерв часов для перераспределения между модулями", a_yes: "Да", a_no: "Нет", a_part: "Частично",
      a_build: "Построить отчёт", a_cov: "Закрытие спроса", a_top: "Три главных пробела", a_props: "Предложения (с учётом колледжа)",
      a_need_eq: "Для проверочного задания нужно: {e} — в колледже нет. Вариант: провести на базе практики или на симуляторе.", a_eq_ok: "Нужное оборудование есть.",
      a_hours_from: "Откуда взять часы: модуль {m} — его результаты не закрывают ни одного востребованного навыка.", a_hours_res: "Резерва достаточно: {r} ч. ≥ {n} ч.", a_hours_short: "Резерва не хватает: {r} ч. < {n} ч. Часы нужно взять из другого модуля.",
      a_teach_note: "Преподавателям рекомендуется стажировка на производстве (тема: {s}).", a_base_note: "Базы практики нет: проверочное задание — на стенде колледжа или по договору с партнёром.",
      a_ai: "Написать пояснение с AI", a_ai_wait: "AI пишет…", a_ai_off: "AI не подключён (на сервере нет OPENAI_API_KEY). Отчёт ниже построен движком правил и работает полностью.", a_ai_err: "Ошибка AI: {e}",
      a_ai_label: "Текст AI. Числа взяты из движка правил; проверьте каждое утверждение.",
      a_qa: "Задать вопрос", a_qa_ph: "Например: что именно работодатели пишут про HART?", a_ask: "Спросить",
      ax_rep: "Отчёт", ax_chat: "Диалог", ax_lesson: "План занятий", ax_more: "Если есть вопросы или нужен план занятий:", a_word: "Отчёт в Word", a_next: "Далее", a_prev: "Назад",
      s_title: "Статистика", s_reg: "Регионы: трудоустройство выпускников", s_reg_note: "Выпускники ТиПО, 2025 г. Трудоустроенные к числу выпускников. Источник: БНС, таблица 14.",
      s_trend: "Атырауская область: выпускники ТиПО, 2020–2025", s_trend_note: "Источник: открытые данные БНС 3.1.c (на 1 октября).",
      s_reg_col: "Колледжи Атырауской области с зарегистрированной программой по специальности", s_reg_col_note: "Источник: реестр образовательных программ ТиППО (map.talap.edu.kz). Текст модулей на открытой странице реестра не показан.",
      s_nat: "Специальность в целом по республике", s_nat_note: "Это республиканское число. Делить его на атырауские вакансии нельзя: региональная разбивка не публикуется.",
      s_vac: "Вакансии: районы, зарплаты, работодатели", s_sal: "Вакансий с указанной зарплатой", s_med: "медиана", s_dist: "По районам",
      s_admitted: "принято", s_enrolled: "обучается", s_graduated: "выпущено",
      tr_title: "Как делается сравнение: путь одной строки", tr_lead: "Берём одну строку реальной вакансии и показываем весь её путь до рейтинга.",
      tr_1: "Строка вакансии", tr_2: "Найденный термин", tr_3: "Навык", tr_4: "Результаты обучения в программе", tr_5: "Статус", tr_6: "Приоритет",
      fs_title: "Международные стандарты (справочно)", fs_lead: "Насколько часто международные стандарты и сертификаты упоминаются в тексте атырауских вакансий. Это справка, а не обязательное требование; решение о включении в программу принимает колледж.",
      fs_col: "Стандарт", fs_n: "вакансий", fs_zero: "В реальных вакансиях не упоминается",
    },
  };
  const w = (k, vars) => { const lang = K().state.lang; let s = (W[lang] && W[lang][k]) ?? W.ru[k] ?? k; if (vars) s = s.replace(/\{(\w+)\}/g, (_, v) => vars[v] ?? ""); return s; };


  Object.assign(W.kk, {
    t_k: "Методист құралдары", t_title: "Бағдарламаны дамыту", t_note: "Барлық деректер осы браузерде ғана сақталады. Серверге ештеңе жіберілмейді.",
    t_survey: "Жұмыс беруші сауалнамасы", t_appr: "Бекіту жолы", t_impact: "Әсерді бақылау", t_std: "Кәсіби стандарт",
    a_k: "Сағатты қайдан алуға болады", a_take: "{m} модулінен {d} сағ. ({m}: {h} сағ., оның нәтижелеріне қатысты сұраныс {x}).",
    a_btn: "{m} модулінен {d} сағ. алу", a_why: "Сұранысы сағатына шаққанда ең аз пәндік модуль таңдалады. Бұл — тек ұсыныс: модуль мазмұнын қысқартуды методист шешеді.",
    a_none: "Сағат алуға болатын модуль табылмады (әр модульде кемінде 24 сағ. қалуы керек).", a_done: "Сағат қайта бөлінді",
    b_lead: "Кәсіпорынға форманы жіберіңіз: әр дағды қаншалықты маңызды, 1-ден 5-ке дейін. Толтырылған жауаптарды осында енгізіңіз немесе CSV арқылы жүктеңіз.",
    b_form: "Сауалнама формасы (Word)", b_csv: "CSV үлгісі", b_up: "Жауаптарды жүктеу (CSV)", b_manual: "Бір кәсіпорынның жауабын қолмен енгізу",
    b_org: "Кәсіпорын", b_add: "Жауапты қосу", b_res: "Жауаптар: {n}", b_n: "Жауап", b_avg: "Орташа",
    b_use: "Сауалнаманы сұранысқа қосу", b_formula: "Қосылса: сұраныс = жұмыс берушілер + 0,5 × (тәлімгер пікірлері + 4–5 баға қойған кәсіпорындар). Дағдылар рейтингі беті вакансиялар бойынша қала береді.",
    b_clear: "Тазалау", b_need: "Кемінде бір дағдыны бағалаңыз.", b_ok: "Сақталды. Барлық жауап: {n}",
    b_doc_t: "Жұмыс беруші сауалнамасы", b_doc_l: "Әр дағды сіздің кәсіпорныңыздағы жаңа маман үшін қаншалықты маңызды? Бір ұяшықты белгілеңіз.", b_doc_scale: "1 — маңызды емес, 3 — пайдалы, 5 — міндетті.",
    c_s0: "Жоба", c_s1: "Кафедрада қаралды", c_s2: "Өндірістік кеңесте келісілді", c_s3: "Бекітілді",
    c_note: "Ескертпе (міндетті емес)", c_note_ph: "мысалы, хаттама №4, 12.01", c_next: "Келесі кезең: {s}", c_back: "Бір кезең кері",
    c_local: "Мәртебе мен тарих осы браузерде сақталады. Басқа компьютерге көшіру үшін JSON файлын экспорттап, сол жерде импорттаңыз.",
    c_exp: "Жұмысты сақтау (JSON)", c_imp: "Жұмысты ашу (JSON)", c_hist: "Тарих", c_empty: "Әзірге жазба жоқ.", c_now: "Қазіргі кезең",
    c_wrong: "файл басқа мамандыққа арналған: {s}",
    d_lead: "Жаңартудың пайдасын дәлелдеу үшін көрсеткіштерді жаңартуға дейін және кейін енгізіңіз. Жаңартудан кейінгі деректер келесі оқу жылында пайда болады.",
    d_metric: "Көрсеткіш", d_before: "Дейін", d_after: "Кейін", d_save: "Сақтау", d_ok: "Сақталды",
    d_grade: "{m} бойынша орташа балл", d_bench: "Стенд тапсырмасын орындағандар, %", d_job: "Мамандығы бойынша жұмысқа орналасқандар, %", d_emp: "Жұмыс берушінің қанағаты (сауалнама, 1–5)",
    d_warn: "«Мысал» белгісі бар сан — оқу мысалындағы (синтетикалық) колледж бағасы. Нақты колледж өз деректерін енгізуі керек. Сайт нәтижені болжамайды.",
    d_how: "Δ = кейін − дейін. Бір жылдағы өзгеріс басқа себептерге де байланысты болуы мүмкін; тұжырым жасау үшін кемінде екі түлек тобын салыстырыңыз.",
    e_lead: "Кәсіби стандарттың еңбек функциялары мен дағдыларын қойыңыз (бір жолға біреу). Сайт сол ережелермен стандарт қандай дағдыларды талап ететінін тауып, бағдарламамен салыстырады.",
    e_paste: "Стандарт мәтіні", e_ph: "Мысалы:\nБақылау-өлшеу аспаптарын тексеру және баптау\nАвтоматтандыру жүйелерінің ақауларын анықтау\n…", e_run: "Салыстыру",
    e_where: "Қазақстанның кәсіби стандарттары «Атамекен» ҰКП тізілімінде (atameken.kz) жарияланады. Сайт стандарт мәтінін өзі ойдан құрастырмайды.",
    e_res: "{n} жол · стандарт талап ететін дағдылар: {r}", e_in_std: "Стандартта", e_in_prog: "Бағдарламада",
    e_none: "Стандарт мәтінінде біздің дағдылардың ешқайсысы табылмады.", e_limit: "Тек осы мамандықтың дағдылары тексеріледі. Стандарттағы басқа функцияларды методист өзі қарауы керек.", e_wait: "Нәтиже мәтінді қойып, «Салыстыру» басқаннан кейін шығады.",
  });
  Object.assign(W.ru, {
    t_k: "Инструменты методиста", t_title: "Развитие программы", t_note: "Все данные хранятся только в этом браузере. На сервер ничего не отправляется.",
    t_survey: "Опрос работодателей", t_appr: "Маршрут утверждения", t_impact: "Контроль эффекта", t_std: "Профстандарт",
    a_k: "Откуда взять часы", a_take: "{d} ч из модуля {m} ({m}: {h} ч, спрос на его результаты {x}).",
    a_btn: "Взять {d} ч из {m}", a_why: "Выбирается предметный модуль с наименьшим спросом на час. Это только подсказка: сокращать содержание модуля решает методист.",
    a_none: "Не найден модуль, из которого можно взять часы (в каждом должно остаться не меньше 24 ч).", a_done: "Часы перераспределены",
    b_lead: "Отправьте форму предприятию: насколько важен каждый навык, от 1 до 5. Заполненные ответы введите здесь или загрузите CSV.",
    b_form: "Форма опроса (Word)", b_csv: "Шаблон CSV", b_up: "Загрузить ответы (CSV)", b_manual: "Ввести ответ одного предприятия вручную",
    b_org: "Предприятие", b_add: "Добавить ответ", b_res: "Ответов: {n}", b_n: "Ответов", b_avg: "Среднее",
    b_use: "Учитывать опрос в спросе", b_formula: "Если включено: спрос = работодатели + 0,5 × (отзывы наставников + предприятия с оценкой 4–5). Страница рейтинга навыков остаётся по вакансиям.",
    b_clear: "Очистить", b_need: "Оцените хотя бы один навык.", b_ok: "Сохранено. Всего ответов: {n}",
    b_doc_t: "Опрос работодателя", b_doc_l: "Насколько важен каждый навык для нового специалиста на вашем предприятии? Отметьте одну клетку.", b_doc_scale: "1 — не важно, 3 — полезно, 5 — обязательно.",
    c_s0: "Проект", c_s1: "Рассмотрено на кафедре", c_s2: "Согласовано с Индустриальным советом", c_s3: "Утверждено",
    c_note: "Примечание (необязательно)", c_note_ph: "например, протокол №4 от 12.01", c_next: "Следующий этап: {s}", c_back: "На этап назад",
    c_local: "Статус и история хранятся в этом браузере. Чтобы перенести на другой компьютер, экспортируйте JSON и импортируйте его там.",
    c_exp: "Сохранить работу (JSON)", c_imp: "Открыть работу (JSON)", c_hist: "История", c_empty: "Записей пока нет.", c_now: "Текущий этап",
    c_wrong: "файл для другой специальности: {s}",
    d_lead: "Чтобы доказать пользу обновления, введите показатели до и после. Данные «после» появятся в следующем учебном году.",
    d_metric: "Показатель", d_before: "До", d_after: "После", d_save: "Сохранить", d_ok: "Сохранено",
    d_grade: "Средний балл по {m}", d_bench: "Выполнили задание на стенде, %", d_job: "Трудоустроены по специальности, %", d_emp: "Удовлетворённость работодателя (опрос, 1–5)",
    d_warn: "Число с пометкой «Пример» — оценка колледжа из учебного примера (синтетика). Реальный колледж вводит свои данные. Сайт не прогнозирует результат.",
    d_how: "Δ = после − до. Изменение за один год может иметь и другие причины; для вывода сравните хотя бы два выпуска.",
    e_lead: "Вставьте трудовые функции и навыки профстандарта (по одной на строку). Сайт теми же правилами найдёт, какие навыки требует стандарт, и сравнит с программой.",
    e_paste: "Текст стандарта", e_ph: "Например:\nПроверка и настройка контрольно-измерительных приборов\nВыявление неисправностей систем автоматизации\n…", e_run: "Сравнить",
    e_where: "Профстандарты Казахстана публикуются в реестре НПП «Атамекен» (atameken.kz). Сайт не сочиняет текст стандарта сам.",
    e_res: "{n} строк · навыков, которые требует стандарт: {r}", e_in_std: "В стандарте", e_in_prog: "В программе",
    e_none: "В тексте стандарта не найдено ни одного из наших навыков.", e_limit: "Проверяются только навыки этой специальности. Остальные функции стандарта методист смотрит сам.", e_wait: "Результат появится после вставки текста и нажатия «Сравнить».",
  });
  /* ---------- program model ---------- */
  const keyProg = () => "kopir.prog." + K().state.spec;
  const keyScen = (x) => `kopir.scen.${K().state.spec}.${x}`;
  function baseProgram() {
    const k = K();
    const saved = localStorage.getItem(keyProg());
    if (saved) { try { const p = JSON.parse(saved); if (p && p.modules) return { ...p, source: "upload" }; } catch (e) { /* ignore */ } }
    const prog = (k.D.programs || []).find((p) => p.specialty === k.state.spec);
    return {
      source: prog && prog.provenance === "real_registry" ? "registry" : "synthetic",
      modules: k.modules().map((m) => ({ id: m.id, code: m.code || m.id, name: k.L(m.name), hours: m.hours,
        outcomes: m.outcomes.map((o) => ({ id: o.id, code: o.code || o.id, text: o.ru, label: k.L(o) })) })),
    };
  }
  function blankScenario(base) {
    return { removed: [], added: [], hours: Object.fromEntries(base.modules.map((m) => [m.id, m.hours])) };
  }
  let WS = null; // {base, scen}
  function ws() {
    const spec = K().state.spec;
    if (!WS || WS.spec !== spec || WS.lang !== K().state.lang) {
      const base = baseProgram();
      let scen = null;
      try { scen = JSON.parse(localStorage.getItem(keyScen("cur")) || "null"); } catch (e) { scen = null; }
      if (!scen || !scen.hours) scen = blankScenario(base);
      WS = { spec, lang: K().state.lang, base, scen };
    }
    return WS;
  }
  const persist = () => localStorage.setItem(keyScen("cur"), JSON.stringify(WS.scen));
  function outcomesOf(base, scen) {
    const list = [];
    base.modules.forEach((m) => m.outcomes.forEach((o) => { if (!scen || !scen.removed.includes(o.id)) list.push({ id: o.id, module: m.id, text: o.text }); }));
    if (scen) scen.added.forEach((a) => list.push({ id: a.id, module: a.module, text: a.text }));
    return list;
  }
  function skillsForEngine() {
    const sv = survey(), hi = sv.use ? surveyHigh(sv) : {};
    // optional survey term: every employer who rated the skill 4–5 counts like one mentor review (weight 0.5)
    return K().skills().map((s) => ({ id: s.id, n_employers: s.n_employers, n_reviews: s.n_reviews + (hi[s.id] || 0), rules: s.rules || { cover: [], related: [] } }));
  }
  /* ---------- local stores for the tools (this browser only) ---------- */
  const jget = (key, dflt) => { try { return JSON.parse(localStorage.getItem(key) || "null") || dflt; } catch (e) { return dflt; } };
  const keyT = (x) => `kopir.${x}.${K().state.spec}`;
  const survey = () => jget(keyT("survey"), { use: false, resp: [] });
  const surveyHigh = (sv) => { const h = {}; sv.resp.forEach((r) => Object.entries(r.ratings || {}).forEach(([id, v]) => { if (Number(v) >= 4) h[id] = (h[id] || 0) + 1; })); return h; };
  const appr = () => jget(keyT("appr"), { status: 0, history: [] });
  const impact = () => jget(keyT("impact"), {});
  function evaluate(scen) { return window.Engine.evaluate(skillsForEngine(), outcomesOf(ws().base, scen)); }

  /* ---------- parsers ---------- */
  function splitCSVLine(line, sep) {
    const out = []; let cur = "", q = false;
    for (let i = 0; i < line.length; i++) {
      const c = line[i];
      if (q) { if (c === '"' && line[i + 1] === '"') { cur += '"'; i++; } else if (c === '"') q = false; else cur += c; }
      else if (c === '"') q = true; else if (c === sep) { out.push(cur); cur = ""; } else cur += c;
    }
    out.push(cur); return out.map((x) => x.trim());
  }
  function parseProgramCSV(text) {
    const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
    const sep = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ";" : ",";
    const head = splitCSVLine(lines[0], sep).map((h) => h.toLowerCase());
    const need = ["module_id", "module_name", "hours", "outcome_id", "outcome_text"];
    const ix = Object.fromEntries(need.map((n) => [n, head.indexOf(n)]));
    const miss = need.filter((n) => ix[n] < 0); if (miss.length) throw new Error(miss.join(", "));
    const mods = new Map();
    lines.slice(1).forEach((l, n) => {
      const r = splitCSVLine(l, sep), mid = r[ix.module_id];
      if (!mid) return;
      if (!mods.has(mid)) mods.set(mid, { id: "U-" + mid, code: mid, name: r[ix.module_name] || mid, hours: Number(r[ix.hours]) || 0, outcomes: [] });
      const txt = r[ix.outcome_text];
      if (txt) mods.get(mid).outcomes.push({ id: `U-${mid}-${r[ix.outcome_id] || n}`, code: r[ix.outcome_id] || String(n + 1), text: txt, label: txt });
      if (txt && txt.length > 600) throw new Error(`row ${n + 2}: > 600`);
    });
    if (!mods.size) throw new Error("0 rows");
    return { modules: [...mods.values()] };
  }
  /* text copied from a registry PDF: "ПМ 3." / "КМ 3." starts a module, "РО 3.1" / "ОН 3.1" an outcome */
  function parseRegistryText(text) {
    const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
    const mods = new Map(); let cur = null, mod = null, sect = "ООД";
    const flush = () => { if (cur && mod) mod.outcomes.push({ ...cur, text: cur.text.replace(/\s+/g, " ").replace(/-\s(?=[а-яәіңғүұқөһё])/g, "").trim(), label: "" }); cur = null; };
    const norm = (p) => (/^(ПМ|КМ)$/.test(p) ? "ПМ" : "ООД");
    const get = (pre, n, name) => { const key = pre + n; if (!mods.has(key)) mods.set(key, { id: `U-${pre}${n}`, code: `${pre} ${n}`, name: name || `${pre} ${n}`, hours: 0, outcomes: [] }); return mods.get(key); };
    for (const l of lines) {
      const mm = l.match(/^(?:\d+\s+)?(ПМ|КМ|ООД|ООМ|БМ|ЖБП|ЖБМ)\s*(\d+)\.?\s*(.*)$/);
      const om = l.match(/^(РО|ОН)\s*(\d+)\.(\d+)\s?\.?\s*(.*)$/);
      if (om) {
        flush();
        mod = get(sect, om[2]); cur = { id: `${mod.id}-${om[2]}.${om[3]}`, code: `${om[1]} ${om[2]}.${om[3]}`, text: om[4] };
      } else if (mm) {
        flush(); sect = norm(mm[1]);
        const m = get(sect, mm[2]); if (mm[3] && m.name === m.code) m.name = mm[3]; mod = m;
      } else if (cur && !/^\d+\s+\d+\s+[КҚK]/.test(l) && l.length < 200) cur.text += " " + l;
      else flush();
    }
    flush();
    const out = [...mods.values()].filter((m) => m.outcomes.length);
    out.forEach((m) => m.outcomes.forEach((o) => { o.label = o.text; }));
    if (!out.length) throw new Error("РО/ОН —");
    return { modules: out };
  }

  /* ---------- helpers ---------- */
  const scoreTxt = (x) => K().fmtP(x) + "%";
  const srcLabel = (b) => w(b.source === "upload" ? "w_src_up" : b.source === "registry" ? "w_src_reg" : "w_src_syn");
  const sumHours = (h) => Object.values(h).reduce((a, b) => a + (Number(b) || 0), 0);
  function proposalsFor() {
    const k = K();
    return k.skills().filter((s) => s.proposal && s.coverage.status !== "covered");
  }
  function targetIn(base, s) {
    const hint = s.proposal && s.proposal.module_hint;
    if (hint && base.modules.some((m) => m.id === hint)) return hint;
    const code = hint ? (K().moduleById(hint) || {}).code : null;
    const byCode = code && base.modules.find((m) => m.code === code);
    return byCode ? byCode.id : (base.modules[0] || {}).id;
  }
  function evidence(skillId, n = 2) {
    const s = K().D.skills.find((x) => x.id === skillId);
    if (!s) return [];
    return s.mentions.filter((m) => !m.duplicate && m.provenance === "real").slice(0, n).map((m) => ({ id: m.vacancy, text: m.text, employer: m.employer, url: (K().vacById(m.vacancy) || {}).url }));
  }

  /* ---------- workspace view ---------- */
  V.work = function () {
    const k = K(); const { base } = ws();
    const nOut = base.modules.reduce((a, m) => a + m.outcomes.length, 0);
    return k.rsHero({ ph: k.photoPlan().work, eyebrow: `${k.esc(k.t("region"))}<em>/</em>${k.specLabel()}`, lede: k.esc(w("w_lede")), title: k.esc(w("w_title")),
      meta: k.kv(base.modules.length, k.state.lang === "kk" ? "модуль" : "модулей") + k.kv(nOut, k.state.lang === "kk" ? "оқыту нәтижесі" : "результатов обучения") }) + `
    <section class="sec sec--white ws">
      <div class="sec-body ws-grid" style="padding-top:clamp(60px,9vh,110px)">
        <aside class="ws-side">
          <div class="ws-card ws-score" id="ws-score"></div>
          <div class="ws-card">
            <p class="eyebrow">${w("w_src")}</p>
            <p class="ws-src"><b>${k.esc(srcLabel(base))}</b></p>
            <label class="btn btn-ghost btn-sm ws-file">${w("w_up_csv")}<input type="file" id="ws-csv" accept=".csv,text/csv" class="sr-only"></label>
            <p class="small muted">${w("w_up_hint")}</p>
            <div class="btn-row"><button class="btn btn-ghost btn-sm" data-ws="tpl">${k.IC.download} ${w("w_tpl")}</button>
              ${base.source === "upload" ? `<button class="btn btn-ghost btn-sm" data-ws="reset-prog">${w("w_reset_prog")}</button>` : ""}</div>
            <details class="ws-paste"><summary>${w("w_paste")}</summary><p class="small muted">${w("w_paste_hint")}</p>
              <textarea id="ws-text" rows="6" aria-label="${w("w_paste")}"></textarea><button class="btn btn-sm" data-ws="parse">${w("w_parse")}</button></details>
            <p class="small" id="ws-msg" role="status" aria-live="polite"></p>
            ${base.source === "upload" ? `<p class="note">${w("w_lang_note")}</p>` : ""}
          </div>
          <div class="ws-card">
            <p class="eyebrow">${w("w_scen")}</p>
            <div id="ws-scen"></div>
          </div>
          <div class="ws-card">
            <p class="eyebrow">${w("w_export")}</p>
            <div class="btn-row"><button class="btn btn-sm" data-ws="word">${k.IC.download} ${w("w_word")}</button><button class="btn btn-ghost btn-sm" data-ws="md">${w("w_md")}</button>
              <button class="btn btn-ghost btn-sm" data-ws="clear">${w("w_reset")}</button></div>
          </div>
        </aside>
        <div class="ws-main">
          <h2 class="display ws-h">${w("w_sugg")}</h2><p class="sec-note">${w("w_sugg_lead")}</p>
          <div id="ws-sugg" class="ws-sugg"></div>
          <h2 class="display ws-h">${w("w_changes")}</h2>
          <div id="ws-changes"></div>
          <h2 class="display ws-h">${w("w_modules")}</h2>
          <div id="ws-mods"></div>
        </div>
      </div>
    </section>
    <section class="sec ws-tools" aria-labelledby="wt-h">
      <header class="sec-head"><p class="eyebrow line">${w("t_k")}</p><h2 class="display sec-title" id="wt-h"><span class="ln"><i>${w("t_title")}</i></span></h2><p class="sec-note line">${w("t_note")}</p></header>
      <div class="sec-body"><div class="wt-tabs" role="tablist" aria-label="${w("t_title")}">${["survey", "appr", "impact", "std"].map((x, i) => `<button type="button" role="tab" id="wt-tab-${x}" aria-controls="wt-panel" aria-selected="${i === 0}" data-wt="${x}"><span class="wt-l">${"BCDE"[i]}</span>${w("t_" + x)}</button>`).join("")}</div>
      <div class="wt-panel" id="wt-panel" role="tabpanel" aria-labelledby="wt-tab-survey"></div></div>
    </section>`;
  };

  function drawWork() {
    const k = K(); const { base, scen } = ws();
    const before = evaluate(null), after = evaluate(scen);
    const budget0 = base.modules.reduce((a, m) => a + (m.hours || 0), 0), budget1 = sumHours(scen.hours), d = budget1 - budget0;
    const el = (id) => document.getElementById(id);
    if (!el("ws-score")) return;
    el("ws-score").innerHTML = `<p class="eyebrow">${w("w_score")}</p>
      <div class="ws-big"><span><small>${w("w_before")}</small><b class="num">${scoreTxt(before.score)}</b></span><span class="ws-arrow" aria-hidden="true">→</span>
        <span><small>${w("w_after")}</small><b class="num ${after.score > before.score ? "is-up" : after.score < before.score ? "is-down" : ""}">${scoreTxt(after.score)}</b></span></div>
      <div class="ws-meter" role="img" aria-label="${scoreTxt(before.score)} → ${scoreTxt(after.score)}"><i style="width:${before.score}%"></i><i class="is-after" style="width:${after.score}%"></i></div>
      <p class="small"><b>${w("w_budget")}:</b> ${budget0} → ${budget1} ${w("w_hours")} · ${d === 0 ? w("w_budget_ok") : `<span class="ws-warn">${w("w_budget_bad", { d: (d > 0 ? "+" : "") + d })}</span>`}</p>
      ${d > 0 ? donorHtml(base, scen, after, d) : ""}
      <p class="small muted">${w("w_score_note")}</p>`;
    // suggestions
    const sugg = proposalsFor();
    el("ws-sugg").innerHTML = sugg.length ? sugg.map((s) => {
      const tgt = targetIn(base, s), m = base.modules.find((x) => x.id === tgt), added = scen.added.some((a) => a.from === s.id);
      return `<article class="ws-s"><div><p class="ws-s-k">${k.st(s.coverage.status)} · ${k.esc(k.SN(s))} · ${s.n_employers} ${k.state.lang === "kk" ? "жұмыс беруші" : "работодателей"}</p>
        <p class="ws-s-t">${k.esc(k.L(s.proposal.outcome))}</p><p class="small muted">${k.esc(k.t("hours", { t: s.proposal.hours.theory, p: s.proposal.hours.practice }))}${(s.videos || []).length ? ` · <a class="ws-vid" href="#/skills/${s.id}">${k.esc(k.t("k_vid"))} (${s.videos.length})</a>` : ""}</p></div>
        ${added ? `<span class="st st--covered">${w("w_added")}</span>` : `<button class="btn btn-sm" data-ws="add-prop" data-id="${s.id}">${w("w_sugg_add", { m: k.esc(m ? m.code : "") })}</button>`}</article>`;
    }).join("") : `<p class="muted">${w("w_none")}</p>`;
    // changes per skill
    const bmap = Object.fromEntries(before.skills.map((x) => [x.id, x]));
    el("ws-changes").innerHTML = `<table class="ws-table"><thead><tr><th>${w("w_col_skill")}</th><th class="num">${w("w_col_dem")}</th><th>${w("w_col_b")}</th><th>${w("w_col_a")}</th></tr></thead><tbody>
      ${after.skills.map((x) => { const s = k.D.skills.find((y) => y.id === x.id), b = bmap[x.id]; const ch = b.status !== x.status;
        return `<tr class="${ch ? "is-ch" : ""}"><td><a href="#/skills/${x.id}">${k.esc(k.SN(s))}</a></td><td class="num">${k.fmtP(x.demand)}</td><td>${k.st(b.status)}</td><td>${k.st(x.status)}</td></tr>`; }).join("")}</tbody></table>`;
    // modules
    el("ws-mods").innerHTML = base.modules.map((m) => `<section class="ws-mod">
      <header><span class="mod-id">${k.esc(m.code)}</span><span class="ws-mod-n">${k.esc(m.name)}</span>
        <label class="ws-h-in">${w("w_hours_ch")} <input type="number" min="0" step="12" value="${scen.hours[m.id] ?? m.hours}" data-ws-hours="${m.id}" aria-label="${k.esc(m.code)} ${w("w_hours_ch")}"></label></header>
      <ul class="outs">${m.outcomes.map((o) => { const off = scen.removed.includes(o.id); return `<li class="${off ? "is-off" : ""}"><code>${k.esc(o.code)}</code>
        <span>${k.esc(o.label || o.text)}</span><label class="ws-keep"><input type="checkbox" data-ws-keep="${o.id}" ${off ? "" : "checked"}> ${w("w_keep")}</label></li>`; }).join("")}
        ${scen.added.filter((a) => a.module === m.id).map((a) => `<li class="is-new"><code>${w("w_new")}</code><span>${k.esc(a.label || a.text)}</span><button class="ws-x" data-ws="del-add" data-id="${a.id}" aria-label="×">×</button></li>`).join("")}</ul>
      <form class="ws-addf" data-ws-form="${m.id}"><input type="text" name="t" placeholder="${w("w_add_ph")}" aria-label="${w("w_add_ph")}" maxlength="400"><button class="btn btn-ghost btn-sm">${w("w_add")}</button></form>
    </section>`).join("");
    drawScen();
    drawTool();
  }
  function drawScen() {
    const el = document.getElementById("ws-scen"); if (!el) return;
    const get = (x) => { try { return JSON.parse(localStorage.getItem(keyScen(x)) || "null"); } catch (e) { return null; } };
    const A = get("A"), B = get("B");
    const line = (x, s) => `<div class="ws-sl"><b>${x}</b> ${s ? `${scoreTxt(evaluate(s).score)} · +${s.added.length} / −${s.removed.length}` : `<span class="muted">${w("w_empty")}</span>`}
      ${s ? `<button class="btn btn-ghost btn-sm" data-ws="load" data-x="${x}">${w("w_load")}</button>` : ""}</div>`;
    let cmp = "";
    if (A && B) {
      const ea = evaluate(A), eb = evaluate(B), k = K();
      const diff = ea.skills.filter((x, i) => x.status !== eb.skills[i].status);
      cmp = `<p class="small"><b>A</b> ${scoreTxt(ea.score)} · <b>B</b> ${scoreTxt(eb.score)}</p>${diff.length ? `<ul class="ws-cmp">${diff.map((x, i) => { const y = eb.skills.find((z) => z.id === x.id); return `<li>${k.esc(k.SN(k.D.skills.find((s) => s.id === x.id)))}: A ${k.st(x.status)} · B ${k.st(y.status)}</li>`; }).join("")}</ul>` : ""}`;
    }
    el.innerHTML = line("A", A) + line("B", B) + `<div class="btn-row"><button class="btn btn-ghost btn-sm" data-ws="save" data-x="A">${w("w_save_a")}</button><button class="btn btn-ghost btn-sm" data-ws="save" data-x="B">${w("w_save_b")}</button></div>` + cmp;
  }

  /* ---------- export ---------- */
  function changesModel() {
    const k = K(); const { base, scen } = ws();
    const before = evaluate(null), after = evaluate(scen);
    const mods = base.modules.map((m) => ({
      m, removed: m.outcomes.filter((o) => scen.removed.includes(o.id)), added: scen.added.filter((a) => a.module === m.id),
      h0: m.hours, h1: Number(scen.hours[m.id] ?? m.hours),
    })).filter((x) => x.removed.length || x.added.length || x.h0 !== x.h1);
    const gained = after.skills.filter((x, i) => x.status !== before.skills[i].status);
    return { k, base, scen, before, after, mods, gained };
  }
  function exportMarkdown() {
    const { k, base, before, after, mods, gained } = changesModel();
    const L = [`# ${w("w_doc_title")}`, "", `**${k.t("specialty")}:** ${k.spec().code} ${k.L(k.spec().name)}`, `**${w("w_src")}:** ${srcLabel(base)}`, `**${w("w_score")}:** ${scoreTxt(before.score)} → ${scoreTxt(after.score)}`, ""];
    if (!mods.length) L.push(w("w_none"));
    mods.forEach(({ m, removed, added, h0, h1 }) => {
      L.push(`## ${m.code} ${m.name}`, "", `${w("w_hours_ch")}: ${h0} → ${h1}`, "");
      removed.forEach((o) => L.push(`- ${w("w_removed")}: ${o.code} ${o.label || o.text}`));
      added.forEach((a) => {
        L.push(`- **${w("w_new")}:** ${a.label || a.text}`);
        const s = a.from && k.D.skills.find((x) => x.id === a.from);
        if (s) {
          L.push(`  - ${w("w_evidence")}:`); evidence(s.id).forEach((e) => L.push(`    > «${e.text}» — ${e.employer}${e.url ? `, ${e.url}` : ""}`));
          L.push(`  - ${w("w_criteria")}:`); k.L(s.proposal.criteria).forEach((c) => L.push(`    - [ ] ${c}`)); (s.videos || []).forEach((v) => L.push(`  - ${k.t("k_vid")}: ${v.title} — https://www.youtube.com/watch?v=${v.id}`));
        }
      });
      L.push("");
    });
    if (gained.length) { L.push(`## ${w("w_changes")}`, ""); gained.forEach((x) => { const b = before.skills.find((y) => y.id === x.id); L.push(`- ${k.SN(k.D.skills.find((s) => s.id === x.id))}: ${k.t("st_" + b.status)} → ${k.t("st_" + x.status)}`); }); L.push(""); }
    const ap = appr();
    L.push(`## ${w("t_appr")}`, "", `${w("c_now")}: ${w("c_s" + ap.status)}`);
    ap.history.forEach((h) => L.push(`- ${h.at} — ${w("c_s" + h.s)}${h.note ? `: ${h.note}` : ""}`));
    L.push("", w("w_doc_sign"));
    return L.join("\n");
  }
  function mdToHtml(md) {
    const e = K().esc;
    return md.split("\n").map((l) => {
      if (l.startsWith("# ")) return `<h1>${e(l.slice(2))}</h1>`;
      if (l.startsWith("## ")) return `<h2>${e(l.slice(3))}</h2>`;
      const q = l.match(/^\s*> (.*)/); if (q) return `<blockquote>${e(q[1])}</blockquote>`;
      const li = l.match(/^(\s*)- (.*)/); if (li) return `<p style="margin:2px 0 2px ${li[1].length * 12 + 12}px">• ${e(li[2]).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>`;
      return l ? `<p>${e(l).replace(/\*\*(.+?)\*\*/g, "<b>$1</b>")}</p>` : "";
    }).join("\n");
  }
  function downloadWord(name, md) {
    const html = `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word"><head><meta charset="utf-8"><title>${K().esc(name)}</title>
      <style>body{font-family:"Times New Roman";font-size:12pt}h1{font-size:16pt}h2{font-size:13pt;margin-top:14pt}blockquote{margin:2pt 0 2pt 28pt;color:#444;font-style:italic}</style></head><body>${mdToHtml(md)}</body></html>`;
    K().download(name, html, "application/msword");
  }

  /* ---------- events ---------- */
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ws]"); if (!b) return;
    const k = K(); const act = b.dataset.ws; const S = ws();
    if (act === "tpl") {
      const rows = [["module_id", "module_name", "hours", "outcome_id", "outcome_text"]];
      S.base.modules.forEach((m) => m.outcomes.forEach((o) => rows.push([m.code, m.name, m.hours, o.code, o.text])));
      k.download(`program_${k.state.spec}.csv`, "﻿" + rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv");
    }
    if (act === "parse") {
      const msg = document.getElementById("ws-msg");
      try { const p = parseRegistryText(document.getElementById("ws-text").value); saveProgram(p); } catch (err) { msg.textContent = w("w_up_err", { e: err.message }); }
    }
    if (act === "reset-prog") { localStorage.removeItem(keyProg()); localStorage.removeItem(keyScen("cur")); WS = null; k.render(); }
    if (act === "add-prop") {
      const s = k.D.skills.find((x) => x.id === b.dataset.id); const mod = targetIn(S.base, s);
      S.scen.added.push({ id: "N-" + s.id, module: mod, text: s.proposal.outcome.ru, label: k.L(s.proposal.outcome), from: s.id });
      S.scen.hours[mod] = (Number(S.scen.hours[mod]) || 0) + s.proposal.hours.theory + s.proposal.hours.practice;
      persist(); drawWork();
    }
    if (act === "del-add") {
      const a = S.scen.added.find((x) => x.id === b.dataset.id);
      if (a && a.from) { const s = k.D.skills.find((x) => x.id === a.from); S.scen.hours[a.module] -= s.proposal.hours.theory + s.proposal.hours.practice; }
      S.scen.added = S.scen.added.filter((x) => x.id !== b.dataset.id); persist(); drawWork();
    }
    if (act === "save") { localStorage.setItem(keyScen(b.dataset.x), JSON.stringify(S.scen)); k.toast(w("w_saved") + ": " + b.dataset.x); drawScen(); }
    if (act === "load") { try { S.scen = JSON.parse(localStorage.getItem(keyScen(b.dataset.x))); persist(); drawWork(); } catch (err) { /* ignore */ } }
    if (act === "clear") { S.scen = blankScenario(S.base); persist(); drawWork(); }
    if (act === "md") k.download(`changes_${k.state.spec}_${k.state.lang}.md`, exportMarkdown());
    if (act === "word") downloadWord(`changes_${k.state.spec}_${k.state.lang}.doc`, exportMarkdown());
  });
  document.addEventListener("change", (e) => {
    const t = e.target; if (!WS) return;
    if (t.dataset && t.dataset.wsKeep) {
      const id = t.dataset.wsKeep; WS.scen.removed = WS.scen.removed.filter((x) => x !== id); if (!t.checked) WS.scen.removed.push(id); persist(); drawWork();
    }
    if (t.dataset && t.dataset.wsHours) { WS.scen.hours[t.dataset.wsHours] = Math.max(0, Number(t.value) || 0); persist(); drawWork(); }
    if (t.id === "ws-csv" && t.files[0]) {
      t.files[0].text().then((txt) => { try { saveProgram(parseProgramCSV(txt)); } catch (err) { document.getElementById("ws-msg").textContent = w("w_up_err", { e: err.message }); } });
    }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target.closest("[data-ws-form]"); if (!f) return;
    e.preventDefault(); const txt = f.t.value.trim(); if (!txt) return;
    WS.scen.added.push({ id: "N-" + Date.now(), module: f.dataset.wsForm, text: txt, label: txt }); persist(); drawWork();
  });
  function saveProgram(p) {
    localStorage.setItem(keyProg(), JSON.stringify(p)); localStorage.removeItem(keyScen("cur")); WS = null;
    K().render();
    const n = p.modules.reduce((a, m) => a + m.outcomes.length, 0);
    const msg = document.getElementById("ws-msg"); if (msg) msg.textContent = w("w_up_ok", { m: p.modules.length, o: n });
  }


  /* ================= tools A–E ================= */
  /* A. where to take hours from: the subject module whose outcomes serve the least demand per hour */
  function donorHtml(base, scen, ev, d) {
    const k = K();
    const recv = new Set(scen.added.map((a) => a.module));
    const dem = {};
    ev.skills.forEach((x) => { const mods = new Set([...x.covered_by, ...x.related].map((c) => c.module)); mods.forEach((m) => { dem[m] = (dem[m] || 0) + x.demand; }); });
    const cand = base.modules.filter((m) => !recv.has(m.id) && !/ООД|ЖБП|ООМ|БМ/.test(m.code))
      .map((m) => ({ m, h: Number(scen.hours[m.id] ?? m.hours) || 0, dem: dem[m.id] || 0 }))
      .filter((x) => x.h - d >= 24)
      .sort((p, q) => p.dem / p.h - q.dem / q.h || q.h - p.h);
    const c = cand[0];
    if (!c) return `<p class="note">${w("a_none")}</p>`;
    return `<div class="ws-donor"><p class="small"><b>${w("a_k")}:</b> ${w("a_take", { m: k.esc(c.m.code), d, h: c.h, x: k.fmtP(c.dem) })}</p>
      <button class="btn btn-sm" data-ws="take" data-id="${c.m.id}" data-h="${d}">${w("a_btn", { m: k.esc(c.m.code), d })}</button>
      <p class="small muted">${w("a_why")}</p></div>`;
  }

  let TAB = "survey";
  function drawTool() {
    const box = document.getElementById("wt-panel"); if (!box) return;
    document.querySelectorAll("[data-wt]").forEach((b) => b.setAttribute("aria-selected", String(b.dataset.wt === TAB)));
    box.setAttribute("aria-labelledby", "wt-tab-" + TAB);
    box.innerHTML = TAB === "survey" ? surveyHtml() : TAB === "appr" ? apprHtml() : TAB === "impact" ? impactHtml() : stdHtml();
  }

  /* B. employer survey: printable form + CSV; answers typed in by the methodologist */
  function surveyHtml() {
    const k = K(), sv = survey(), sk = k.skills(), hi = surveyHigh(sv);
    const stat = (id) => { const v = sv.resp.map((r) => Number((r.ratings || {})[id])).filter((x) => x >= 1 && x <= 5); return v.length ? { n: v.length, avg: v.reduce((a, b) => a + b, 0) / v.length } : null; };
    return `<div class="wt-grid"><div>
      <p>${w("b_lead")}</p>
      <div class="btn-row"><button class="btn btn-sm" data-ws="sv-form">${k.IC.download} ${w("b_form")}</button><button class="btn btn-ghost btn-sm" data-ws="sv-csv">${w("b_csv")}</button>
        <label class="btn btn-ghost btn-sm ws-file">${w("b_up")}<input type="file" id="sv-file" accept=".csv,text/csv" class="sr-only"></label></div>
      <form class="wt-form" id="sv-add"><p class="eyebrow">${w("b_manual")}</p>
        <label class="wt-f">${w("b_org")}<input name="org" required maxlength="120"></label>
        <div class="wt-rates">${sk.map((s) => `<label class="wt-rate"><span>${k.esc(k.SN(s))}</span><select name="r_${s.id}"><option value="">—</option>${[1, 2, 3, 4, 5].map((n) => `<option>${n}</option>`).join("")}</select></label>`).join("")}</div>
        <button class="btn btn-sm">${w("b_add")}</button></form>
      <p class="small" id="sv-msg" role="status" aria-live="polite"></p>
    </div><div>
      <p class="eyebrow">${w("b_res", { n: sv.resp.length })}</p>
      <table class="ws-table"><thead><tr><th>${w("w_col_skill")}</th><th class="num">${w("b_n")}</th><th class="num">${w("b_avg")}</th><th class="num">4–5</th></tr></thead><tbody>
        ${sk.map((s) => { const x = stat(s.id); return `<tr><td>${k.esc(k.SN(s))}</td><td class="num">${x ? x.n : "—"}</td><td class="num">${x ? k.fmtP(Math.round(x.avg * 10) / 10) : "—"}</td><td class="num">${hi[s.id] || 0}</td></tr>`; }).join("")}</tbody></table>
      <label class="wt-check"><input type="checkbox" id="sv-use" ${sv.use ? "checked" : ""} ${sv.resp.length ? "" : "disabled"}> ${w("b_use")}</label>
      <p class="small muted">${w("b_formula")}</p>
      ${sv.resp.length ? `<button class="btn btn-ghost btn-sm" data-ws="sv-clear">${w("b_clear")}</button>` : ""}
    </div></div>`;
  }

  /* C. approval route with dated history */
  function apprHtml() {
    const k = K(), ap = appr();
    return `<div class="wt-grid"><div>
      <ol class="wt-route">${[0, 1, 2, 3].map((i) => `<li class="${i < ap.status ? "is-done" : i === ap.status ? "is-now" : ""}"><span>${i + 1}</span>${w("c_s" + i)}</li>`).join("")}</ol>
      <form class="wt-form" id="ap-form"><label class="wt-f">${w("c_note")}<input name="note" maxlength="200" placeholder="${w("c_note_ph")}"></label>
        <div class="btn-row">${ap.status < 3 ? `<button class="btn btn-sm" name="go" value="next">${w("c_next", { s: w("c_s" + (ap.status + 1)) })}</button>` : ""}
          ${ap.status > 0 ? `<button class="btn btn-ghost btn-sm" name="go" value="back">${w("c_back")}</button>` : ""}</div></form>
      <p class="small muted">${w("c_local")}</p>
      <div class="btn-row"><button class="btn btn-ghost btn-sm" data-ws="st-export">${k.IC.download} ${w("c_exp")}</button>
        <label class="btn btn-ghost btn-sm ws-file">${w("c_imp")}<input type="file" id="st-file" accept=".json,application/json" class="sr-only"></label></div>
      <p class="small" id="ap-msg" role="status" aria-live="polite"></p>
    </div><div>
      <p class="eyebrow">${w("c_hist")}</p>
      ${ap.history.length ? `<ul class="wt-hist">${ap.history.slice().reverse().map((h) => `<li><time>${k.esc(h.at)}</time><b>${w("c_s" + h.s)}</b>${h.note ? `<span>${k.esc(h.note)}</span>` : ""}</li>`).join("")}</ul>` : `<p class="muted">${w("c_empty")}</p>`}
    </div></div>`;
  }

  /* D. impact: before/after figures typed in; the demo baseline is labelled */
  function impactMetrics() {
    const k = K(), { scen } = ws();
    const mods = [...new Set(scen.added.map((a) => a.module))];
    const m = mods[0] || (proposalsFor()[0] && targetIn(ws().base, proposalsFor()[0]));
    const mm = m ? ws().base.modules.find((x) => x.id === m) : null;
    const g = k.D.college_demo.grades.filter((x) => x.module === m);
    const demo = g.length && ws().base.source !== "upload" ? Math.round(g.reduce((a, b) => a + b.score, 0) / g.length) : "";
    return [
      { id: "grade", label: w("d_grade", { m: mm ? mm.code : "—" }), demo },
      { id: "bench", label: w("d_bench"), demo: "" },
      { id: "job", label: w("d_job"), demo: "" },
      { id: "emp", label: w("d_emp"), demo: "" },
    ];
  }
  function impactHtml() {
    const k = K(), im = impact(), ms = impactMetrics();
    return `<div class="wt-grid"><div>
      <p>${w("d_lead")}</p>
      <form id="im-form"><table class="ws-table wt-im"><thead><tr><th>${w("d_metric")}</th><th class="num">${w("d_before")}</th><th class="num">${w("d_after")}</th><th class="num">Δ</th></tr></thead><tbody>
        ${ms.map((x) => { const r = im[x.id] || {}; const b = r.before ?? x.demo, a = r.after ?? ""; const both = b !== "" && a !== "";
          return `<tr><td>${k.esc(x.label)}${r.before == null && x.demo !== "" ? ` <span class="st st--partial">${k.t("prov_synth")}</span>` : ""}</td>
          <td class="num"><input type="number" step="0.1" name="${x.id}_b" value="${k.esc(String(b))}" aria-label="${k.esc(x.label)} — ${w("d_before")}"></td>
          <td class="num"><input type="number" step="0.1" name="${x.id}_a" value="${k.esc(String(a))}" aria-label="${k.esc(x.label)} — ${w("d_after")}"></td>
          <td class="num">${both ? `<b class="${a - b > 0 ? "is-up" : a - b < 0 ? "is-down" : ""}">${a - b > 0 ? "+" : ""}${k.fmtP(Math.round((a - b) * 10) / 10)}</b>` : "—"}</td></tr>`; }).join("")}</tbody></table>
        <button class="btn btn-sm">${w("d_save")}</button></form>
      <p class="small" id="im-msg" role="status" aria-live="polite"></p>
    </div><div><p class="note">${w("d_warn")}</p><p class="small muted">${w("d_how")}</p></div></div>`;
  }

  /* E. professional standard: paste its labour functions; the same rules find which demanded skills it requires */
  function stdHtml() {
    const k = K(), txt = localStorage.getItem(keyT("std")) || "";
    let res = "";
    if (txt.trim()) {
      const lines = txt.split(/\r?\n/).map((l) => l.trim()).filter((l) => l.length > 3).map((l, i) => ({ id: "S" + i, module: "STD", text: l }));
      const std = window.Engine.evaluate(skillsForEngine(), lines), prog = evaluate(ws().scen);
      const pm = Object.fromEntries(prog.skills.map((x) => [x.id, x]));
      const req = std.skills.filter((x) => x.status !== "gap");
      res = `<p class="eyebrow">${w("e_res", { n: lines.length, r: req.length })}</p>
        ${req.length ? `<table class="ws-table"><thead><tr><th>${w("w_col_skill")}</th><th>${w("e_in_std")}</th><th>${w("e_in_prog")}</th></tr></thead><tbody>
          ${req.map((x) => { const s = k.D.skills.find((y) => y.id === x.id); const line = lines.find((l) => l.id === (x.covered_by[0] || x.related[0] || {}).id);
            return `<tr><td><a href="#/skills/${x.id}">${k.esc(k.SN(s))}</a>${line ? `<span class="small muted wt-q">«${k.esc(line.text.slice(0, 140))}»</span>` : ""}</td><td>${k.st(x.status)}</td><td>${k.st(pm[x.id].status)}</td></tr>`; }).join("")}</tbody></table>` : `<p class="muted">${w("e_none")}</p>`}
        <p class="small muted">${w("e_limit")}</p>`;
    }
    return `<div class="wt-grid"><div>
      <p>${w("e_lead")}</p>
      <label class="wt-f">${w("e_paste")}<textarea id="std-text" rows="9" placeholder="${w("e_ph")}">${k.esc(txt)}</textarea></label>
      <div class="btn-row"><button class="btn btn-sm" data-ws="std-run">${w("e_run")}</button>${txt ? `<button class="btn btn-ghost btn-sm" data-ws="std-clear">${w("b_clear")}</button>` : ""}</div>
      <p class="small muted">${w("e_where")}</p>
    </div><div>${res || `<p class="muted">${w("e_wait")}</p>`}</div></div>`;
  }

  function surveyFormMd() {
    const k = K();
    const L = [`# ${w("b_doc_t")}`, "", `**${k.t("specialty")}:** ${k.spec().code} ${k.L(k.spec().name)}`, "", w("b_doc_l"), "", `${w("b_org")}: ____________________`, ""];
    k.skills().forEach((s, i) => L.push(`${i + 1}. ${k.SN(s)} — ☐1 ☐2 ☐3 ☐4 ☐5`));
    L.push("", w("b_doc_scale"));
    return L.join("\n");
  }
  function parseSurveyCSV(text) {
    const lines = text.replace(/^﻿/, "").split(/\r?\n/).filter((l) => l.trim());
    const sep = (lines[0].match(/;/g) || []).length > (lines[0].match(/,/g) || []).length ? ";" : ",";
    const head = splitCSVLine(lines[0], sep).map((h) => h.toLowerCase());
    const io = head.indexOf("org"), is = head.indexOf("skill_id"), ir = head.indexOf("rating");
    if (io < 0 || is < 0 || ir < 0) throw new Error("org, skill_id, rating");
    const ids = new Set(K().skills().map((s) => s.id)), by = new Map();
    lines.slice(1).forEach((l) => { const r = splitCSVLine(l, sep); const v = Number(r[ir]); if (!r[io] || !ids.has(r[is]) || !(v >= 1 && v <= 5)) return;
      if (!by.has(r[io])) by.set(r[io], { org: r[io], ratings: {} }); by.get(r[io]).ratings[r[is]] = v; });
    if (!by.size) throw new Error("0 rows");
    return [...by.values()];
  }
  const today = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`; };

  document.addEventListener("click", (e) => {
    const tb = e.target.closest && e.target.closest("[data-wt]");
    if (tb) { TAB = tb.dataset.wt; drawTool(); return; }
    const b = e.target.closest && e.target.closest("[data-ws]"); if (!b) return;
    const k = K(), act = b.dataset.ws;
    if (act === "take") { const S = ws(); S.scen.hours[b.dataset.id] = (Number(S.scen.hours[b.dataset.id]) || 0) - Number(b.dataset.h); persist(); drawWork(); k.toast(w("a_done")); }
    if (act === "sv-form") downloadWord(`survey_${k.state.spec}_${k.state.lang}.doc`, surveyFormMd());
    if (act === "sv-csv") k.download(`survey_${k.state.spec}.csv`, "﻿" + [["org", "skill_id", "skill", "rating"], ...k.skills().map((s) => ["", s.id, k.SN(s), ""])].map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(",")).join("\n"), "text/csv");
    if (act === "sv-clear") { localStorage.removeItem(keyT("survey")); drawWork(); }
    if (act === "st-export") {
      const pre = `.${k.state.spec}`, dump = {};
      for (let i = 0; i < localStorage.length; i++) { const key = localStorage.key(i); if (key.startsWith("kopir.") && (key.endsWith(pre) || key.includes(pre + "."))) dump[key] = localStorage.getItem(key); }
      k.download(`kopir_${k.state.spec}_${today()}.json`, JSON.stringify({ kopir: 1, spec: k.state.spec, saved: today(), data: dump }, null, 1), "application/json");
    }
    if (act === "std-run") { localStorage.setItem(keyT("std"), document.getElementById("std-text").value.slice(0, 20000)); drawTool(); }
    if (act === "std-clear") { localStorage.removeItem(keyT("std")); drawTool(); }
  });
  document.addEventListener("submit", (e) => {
    const f = e.target;
    if (f.id === "sv-add") {
      e.preventDefault(); const sv = survey(); const ratings = {};
      K().skills().forEach((s) => { const v = f["r_" + s.id].value; if (v) ratings[s.id] = Number(v); });
      if (!Object.keys(ratings).length) { document.getElementById("sv-msg").textContent = w("b_need"); return; }
      sv.resp.push({ org: f.org.value.trim(), ratings }); localStorage.setItem(keyT("survey"), JSON.stringify(sv)); drawWork();
      const m = document.getElementById("sv-msg"); if (m) m.textContent = w("b_ok", { n: sv.resp.length });
    }
    if (f.id === "ap-form") {
      e.preventDefault(); const ap = appr(); const go = e.submitter ? e.submitter.value : "next";
      ap.status = Math.max(0, Math.min(3, ap.status + (go === "back" ? -1 : 1)));
      ap.history.push({ s: ap.status, at: today(), note: f.note.value.trim().slice(0, 200) });
      localStorage.setItem(keyT("appr"), JSON.stringify(ap)); drawTool();
    }
    if (f.id === "im-form") {
      e.preventDefault(); const im = {};
      impactMetrics().forEach((x) => { const b = f[x.id + "_b"].value, a = f[x.id + "_a"].value; im[x.id] = { before: b === "" ? null : Number(b), after: a === "" ? null : Number(a) }; });
      localStorage.setItem(keyT("impact"), JSON.stringify(im)); drawTool();
      const m = document.getElementById("im-msg"); if (m) m.textContent = w("d_ok");
    }
  });
  document.addEventListener("change", (e) => {
    const t = e.target;
    if (t.id === "sv-use") { const sv = survey(); sv.use = t.checked; localStorage.setItem(keyT("survey"), JSON.stringify(sv)); drawWork(); }
    if (t.id === "sv-file" && t.files[0]) t.files[0].text().then((txt) => {
      try { const sv = survey(); sv.resp = sv.resp.concat(parseSurveyCSV(txt)); localStorage.setItem(keyT("survey"), JSON.stringify(sv)); drawWork(); }
      catch (err) { const m = document.getElementById("sv-msg"); if (m) m.textContent = w("w_up_err", { e: err.message }); } });
    if (t.id === "st-file" && t.files[0]) t.files[0].text().then((txt) => {
      const m = () => document.getElementById("ap-msg");
      try { const j = JSON.parse(txt); if (!j || j.kopir !== 1 || !j.data) throw new Error("format");
        if (j.spec !== K().state.spec) throw new Error(w("c_wrong", { s: j.spec }));
        const pre = "." + j.spec; Object.entries(j.data).forEach(([key, v]) => { if (key.startsWith("kopir.") && (key.endsWith(pre) || key.includes(pre + ".")) && typeof v === "string" && v.length < 2e6) localStorage.setItem(key, v); });
        WS = null; K().render(); }
      catch (err) { if (m()) m().textContent = w("w_up_err", { e: err.message }); } });
  });
  /* ---------- assistant ---------- */
  const EQUIP = {
    kipia: ["ПЛК + HMI", "HART", "калибратор", "датчики 4–20 мА"],
    electro: ["стенд РЗА", "мегаомметр", "кабельный полигон", "стенд схем"],
    production: ["тренажёр добычи", "насосный стенд", "лаборатория химии"],
    refining: ["тренажёр установки", "насосный стенд", "лаборатория"],
    drilling: ["буровой тренажёр", "полигон КРС", "страховочная система"],
  };
  /* which equipment a proposal's bench task needs (by skill) */
  const NEEDS = { ctrl_diag: "ПЛК + HMI", hart_420: "HART", sensors: "датчики 4–20 мА", el_hv: "стенд РЗА", el_cable: "кабельный полигон", el_schematics: "стенд схем",
    pr_pump: "насосный стенд", pr_chem: "лаборатория химии", rf_faults: "тренажёр установки", dr_workover: "полигон КРС", dr_rigup: "буровой тренажёр", dr_height: "страховочная система" };
  const AKEY = () => "kopir.assist." + K().state.spec;
  function aState() { try { return JSON.parse(localStorage.getItem(AKEY()) || "null") || { step: 1 }; } catch (e) { return { step: 1 }; } }
  function aSave(s) { localStorage.setItem(AKEY(), JSON.stringify(s)); }

  const axTab = () => sessionStorage.getItem("kopir.axtab") || "rep";
  document.addEventListener("click", (e) => {
    const b = e.target.closest("[data-ax]"); if (!b) return;
    sessionStorage.setItem("kopir.axtab", b.dataset.ax);
    document.querySelectorAll("[data-ax]").forEach((x) => { const on = x === b; x.classList.toggle("is-on", on); x.setAttribute("aria-selected", String(on)); });
    [["rep", "as"], ["chat", "as-chat"], ["lesson", "as-lesson"]].forEach(([id, el]) => { const n = document.getElementById(el); if (n) n.hidden = id !== b.dataset.ax; });
  });
  V.assistant = function () {
    const k = K();
    return k.rsHero({ ph: "memorial", eyebrow: `${k.esc(k.t("region"))}<em>/</em>${k.specLabel()}`, lede: k.esc(w("a_lede")), title: k.esc(w("a_title")) }) +
      `<section class="sec sec--white"><div class="sec-body as" style="padding-top:clamp(60px,9vh,110px)">
        <div class="wt-tabs as-tabs" role="tablist" aria-label="${k.esc(w("a_title"))}">${[["rep", "A", w("ax_rep")], ["chat", "B", w("ax_chat")], ["lesson", "C", w("ax_lesson")]].map(([id, l, n]) =>
          `<button type="button" role="tab" id="ax-tab-${id}" data-ax="${id}" aria-selected="${axTab() === id}" class="${axTab() === id ? "is-on" : ""}"><span class="wt-l">${l}</span>${k.esc(n)}</button>`).join("")}</div>
        <div id="as" role="tabpanel" ${axTab() === "rep" ? "" : "hidden"}></div>
        <div id="as-chat" role="tabpanel" ${axTab() === "chat" ? "" : "hidden"}></div>
        <div id="as-lesson" role="tabpanel" ${axTab() === "lesson" ? "" : "hidden"}></div></div></section>`;
  };
  function reportModel(a) {
    const k = K(); const { base, scen } = ws(); const ev = evaluate(scen);
    const sk = k.skills();
    const gaps = ev.skills.map((x) => ({ ...x, s: sk.find((y) => y.id === x.id) })).filter((x) => x.status !== "covered").sort((p, q) => q.priority - p.priority);
    // module whose outcomes cover none of the demanded skills -> donor of hours
    const used = new Set(); ev.skills.forEach((x) => [...x.covered_by, ...x.related].forEach((c) => used.add(c.module)));
    const donor = base.modules.filter((m) => !used.has(m.id) && !/ООД|ЖБП/.test(m.code)).sort((p, q) => (q.hours || 0) - (p.hours || 0))[0];
    const eq = new Set(a.equip || []);
    const props = gaps.filter((g) => g.s.proposal).slice(0, 3).map((g) => {
      const need = NEEDS[g.id]; const h = g.s.proposal.hours.theory + g.s.proposal.hours.practice;
      return { g, need, hasEq: !need || eq.has(need), h, ev: evidence(g.id, 2) };
    });
    const needH = props.reduce((x, p) => x + p.h, 0);
    return { ev, gaps, props, donor, needH, reserve: Number(a.reserve) || 0, base };
  }
  function drawAssist() {
    const el = document.getElementById("as"); if (!el) return;
    const k = K(); const a = aState(); const { base } = ws();
    const steps = [w("a_s1"), w("a_s2"), w("a_s3"), w("a_s4")];
    const nav = `<ol class="as-steps">${steps.map((s, i) => `<li class="${a.step === i + 1 ? "is-on" : a.step > i + 1 ? "is-done" : ""}"><span>${k.two(i + 1)}</span>${k.esc(s)}</li>`).join("")}</ol>`;
    const radio = (name, val) => ["yes", "part", "no"].map((v) => `<label class="as-r"><input type="radio" name="${name}" value="${v}" ${val === v ? "checked" : ""}> ${w("a_" + v)}</label>`).join("");
    let body = "";
    if (a.step === 1) body = `<div class="as-form">
        <label>${w("a_college")}<input type="text" name="college" value="${k.esc(a.college || "")}" maxlength="160"></label>
        <label>${k.t("specialty")}<input type="text" value="${k.esc(k.spec().code + " " + k.L(k.spec().name))}" disabled></label>
        <label>${w("a_level")}<select name="level"><option value="3W" ${a.level === "3W" ? "selected" : ""}>3W — ${k.esc(k.L(k.spec().qualification))}</option><option value="4S" ${a.level === "4S" ? "selected" : ""}>4S — ${k.state.lang === "kk" ? "Техник-технолог / техник" : "Техник-технолог / техник"}</option></select></label>
        <label>${w("a_lang")}<select name="tlang"><option value="kk" ${a.tlang === "kk" ? "selected" : ""}>Қазақ</option><option value="ru" ${a.tlang === "ru" ? "selected" : ""}>Русский</option></select></label></div>`;
    if (a.step === 2) { const n = base.modules.reduce((x, m) => x + m.outcomes.length, 0);
      body = `<p class="as-p">${w("a_prog_uses", { m: base.modules.length, o: n, src: k.esc(srcLabel(base)) })}</p><a class="btn btn-ghost btn-sm" href="#/work">${w("a_prog_go")}</a>
        <ul class="outs as-mods">${base.modules.map((m) => `<li><code>${k.esc(m.code)}</code><span>${k.esc(m.name)} · ${m.outcomes.length} · ${m.hours || 0} ${w("w_hours")}</span></li>`).join("")}</ul>`; }
    if (a.step === 3) body = `<div class="as-form">
        <fieldset><legend>${w("a_q_equip")}</legend>${(EQUIP[k.state.spec] || []).map((e) => `<label class="as-c"><input type="checkbox" name="equip" value="${k.esc(e)}" ${(a.equip || []).includes(e) ? "checked" : ""}> ${k.esc(e)}</label>`).join("")}</fieldset>
        <fieldset><legend>${w("a_q_base")}</legend>${radio("base", a.base)}</fieldset>
        <fieldset><legend>${w("a_q_dual")}</legend>${radio("dual", a.dual)}</fieldset>
        <fieldset><legend>${w("a_q_teach")}</legend>${radio("teach", a.teach)}</fieldset>
        <label>${w("a_q_res")} (${w("w_hours")})<input type="number" name="reserve" min="0" step="12" value="${k.esc(a.reserve ?? 0)}"></label></div>`;
    if (a.step === 4) body = reportHtml(a);
    el.innerHTML = nav + `<form id="as-form" class="as-body">${body}
      <div class="btn-row as-nav">${a.step > 1 ? `<button type="button" class="btn btn-ghost btn-sm" data-as="prev">${w("a_prev")}</button>` : ""}
      ${a.step < 3 ? `<button type="button" class="btn btn-sm" data-as="next">${w("a_next")} ${k.IC.arrow}</button>` : a.step === 3 ? `<button type="button" class="btn btn-sm" data-as="next">${w("a_build")} ${k.IC.arrow}</button>` : ""}</div></form>`;
  }
  function reportHtml(a) {
    const k = K(); const r = reportModel(a);
    const lang = k.state.lang;
    return `<div class="as-rep" id="as-rep">
      ${a.college ? `<p class="eyebrow">${k.esc(a.college)} · ${k.esc(k.spec().code)} · ${k.esc(a.level || "3W")}</p>` : ""}
      <div class="as-kpi"><b class="num">${scoreTxt(r.ev.score)}</b><span>${w("a_cov")}<br><small class="muted">${w("w_score_note")}</small></span></div>
      <h3>${w("a_top")}</h3>
      <ol class="as-gaps">${r.gaps.slice(0, 3).map((g) => { const q = evidence(g.id, 1)[0]; return `<li><p><a href="#/skills/${g.id}"><b>${k.esc(k.SN(g.s))}</b></a> ${k.st(g.status)} · ${g.s.n_employers} ${lang === "kk" ? "жұмыс беруші" : "работодателей"}</p>
        ${q ? `<p class="fq">«${k.esc(q.text)}» <span class="small muted">— ${k.esc(q.employer)}</span></p>` : ""}</li>`; }).join("") || `<li>${w("w_none")}</li>`}</ol>
      <h3>${w("a_props")}</h3>
      ${r.props.map((p) => `<article class="as-prop"><p class="eyebrow">${k.esc(k.mc(k.moduleById(p.g.s.proposal.module_hint)))} · ${p.h} ${w("w_hours")}</p>
        <p class="as-out">${k.esc(k.L(p.g.s.proposal.outcome))}</p>
        <p class="small"><b>${k.t("lab_title")}:</b> ${k.esc(k.L(p.g.s.proposal.lab_task))}</p>
        ${(p.g.s.videos || []).length ? `<p class="small"><b>${k.esc(k.t("k_vid"))}:</b> ${p.g.s.videos.map((v) => `<a href="https://www.youtube.com/watch?v=${k.esc(v.id)}" target="_blank" rel="noopener noreferrer">${k.esc(v.title)}</a>`).join("; ")}</p>` : ""}
        <p class="note">${p.hasEq ? w("a_eq_ok") : w("a_need_eq", { e: k.esc(p.need) })}</p>
        ${a.teach === "no" ? `<p class="note">${w("a_teach_note", { s: k.esc(k.SN(p.g.s)) })}</p>` : ""}
        ${a.base === "no" ? `<p class="note">${w("a_base_note")}</p>` : ""}</article>`).join("")}
      <p class="note">${r.reserve >= r.needH ? w("a_hours_res", { r: r.reserve, n: r.needH }) : w("a_hours_short", { r: r.reserve, n: r.needH })}
        ${r.donor && r.reserve < r.needH ? " " + w("a_hours_from", { m: k.esc(r.donor.code + " «" + r.donor.name + "»") }) : ""}</p>
      <div class="btn-row"><button type="button" class="btn btn-sm" data-as="ai">${w("a_ai")}</button><button type="button" class="btn btn-ghost btn-sm" data-as="word">${k.IC.download} ${w("a_word")}</button>
        <a class="btn btn-ghost btn-sm" href="#/work">${w("nav_work")}</a></div>
      <div id="as-ai" class="as-ai" role="status" aria-live="polite"></div>
      <p class="small muted">${w("ax_more")} <button type="button" class="linklike" data-ax="chat">${w("ax_chat")}</button> · <button type="button" class="linklike" data-ax="lesson">${w("ax_lesson")}</button></p>
    </div>`;
  }
  function reportFacts(a) {
    const k = K(); const r = reportModel(a);
    return {
      lang: k.state.lang, college: a.college || "", specialty: `${k.spec().code} ${k.spec().official_name_ru}`, level: a.level || "3W",
      program_source: r.base.source, coverage_percent: r.ev.score,
      answers: { equipment: a.equip || [], practice_base: a.base || "", dual: a.dual || "", teachers_internship: a.teach || "", hours_reserve: r.reserve },
      skills: r.ev.skills.map((x) => { const s = k.D.skills.find((y) => y.id === x.id); return { id: x.id, name: s.name.ru, status: x.status, employers: s.n_employers, employer_names: s.employers, employer_names_real: s.employers_real, priority: x.priority,
        evidence: evidence(x.id, 3).map((e) => ({ id: e.id, text: e.text, employer: e.employer })),
        proposal: s.proposal && x.status !== "covered" ? { module: k.mc(k.moduleById(s.proposal.module_hint)), outcome: s.proposal.outcome.ru, hours: s.proposal.hours } : null }; }),
      hours_needed: r.needH, donor_module: r.donor ? `${r.donor.code} ${r.donor.name}` : null,
    };
  }
  function reportMarkdown(a) {
    const k = K(); const r = reportModel(a);
    const L = [`# ${w("a_title")}: ${k.spec().code} ${k.L(k.spec().name)}`, a.college ? `**${w("a_college")}:** ${a.college}` : "", `**${w("a_cov")}:** ${scoreTxt(r.ev.score)}`, "", `## ${w("a_top")}`];
    r.gaps.slice(0, 3).forEach((g) => { L.push(`- ${k.SN(g.s)} — ${k.t("st_" + g.status)}, ${g.s.n_employers}`); evidence(g.id, 1).forEach((e) => L.push(`  > «${e.text}» — ${e.employer}`)); });
    L.push("", `## ${w("a_props")}`);
    r.props.forEach((p) => { L.push(`- **${k.mc(k.moduleById(p.g.s.proposal.module_hint))}:** ${k.L(p.g.s.proposal.outcome)} (${p.h} ${w("w_hours")})`, `  - ${k.t("lab_title")}: ${k.L(p.g.s.proposal.lab_task)}`, `  - ${p.hasEq ? w("a_eq_ok") : w("a_need_eq", { e: p.need })}`); (p.g.s.videos || []).forEach((v) => L.push(`  - ${k.t("k_vid")}: ${v.title} — https://www.youtube.com/watch?v=${v.id}`)); });
    const ai = document.getElementById("as-ai"); if (ai && ai.dataset.text) L.push("", "## AI", ai.dataset.text, "", `_${w("a_ai_label")}_`);
    L.push("", w("w_doc_sign"));
    return L.join("\n");
  }
  async function callAI(mode, payload) {
    const res = await fetch("/api/assistant", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ mode, ...payload }) });
    const j = await res.json().catch(() => ({}));
    if ([404, 405, 501, 503].includes(res.status) || j.error === "no_key") return { off: true };
    if (!res.ok) throw new Error(j.error || res.status);
    return j;
  }
  function showAI(box, j) {
    const k = K();
    if (j.off) { box.innerHTML = `<p class="note">${w("a_ai_off")}</p>`; return; }
    box.dataset.text = j.text;
    box.innerHTML = `<p class="small muted">${w("a_ai_label")} (${k.esc(j.model || "")})</p>` + k.esc(j.text).split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  }
  document.addEventListener("click", async (e) => {
    const b = e.target.closest("[data-as]"); if (!b) return;
    const a = aState(); const form = document.getElementById("as-form");
    if (form && a.step < 4) {
      const fd = new FormData(form);
      ["college", "level", "tlang", "base", "dual", "teach", "reserve"].forEach((n) => { if (fd.has(n)) a[n] = fd.get(n); });
      if (a.step === 3) a.equip = fd.getAll("equip");
    }
    if (b.dataset.as === "next") { a.step = Math.min(4, a.step + 1); aSave(a); drawAssist(); }
    if (b.dataset.as === "prev") { a.step = Math.max(1, a.step - 1); aSave(a); drawAssist(); }
    if (b.dataset.as === "word") downloadWord(`report_${K().state.spec}_${K().state.lang}.doc`, reportMarkdown(a));
    if (b.dataset.as === "ai" || b.dataset.as === "ask") {
      const box = document.getElementById(b.dataset.as === "ai" ? "as-ai" : "as-ans");
      const q = b.dataset.as === "ask" ? (document.getElementById("as-q").value || "").trim() : "";
      if (b.dataset.as === "ask" && !q) return;
      box.textContent = w("a_ai_wait"); b.disabled = true;
      try { showAI(box, await callAI(b.dataset.as === "ai" ? "report" : "qa", { facts: reportFacts(a), question: q })); }
      catch (err) { box.textContent = w("a_ai_err", { e: err.message }); }
      finally { b.disabled = false; }
    }
  });

  /* ---------- statistics, trace, foreign standards (inserted into existing pages) ---------- */
  function statsHtml() {
    const k = K(); const X = k.D.stats_ext || {}; const code = k.spec().code; const lang = k.state.lang;
    const regs = (X.regions || []).slice().sort((p, q) => q.employment_rate - p.employment_rate);
    const maxR = Math.max(...regs.map((r) => r.employment_rate), 1);
    const trend = (X.graduates_trend || {})["АТЫРАУСКАЯ ОБЛАСТЬ"] || {};
    const ty = Object.keys(trend), tmax = Math.max(...Object.values(trend), 1);
    const colleges = (X.registry_atyrau || {})[code] || [];
    const nat = (k.D.stats.specialty_national || {})[code];
    const vs = k.D.vacancies.filter((v) => v.specialty === k.state.spec && v.provenance === "real" && !v.duplicate_of);
    const sal = vs.map((v) => Number(String(v.salary || "").replace(/[^\d]/g, "").slice(0, 7))).filter((x) => x >= 85000 && x < 5000000).sort((p, q) => p - q);
    const med = sal.length ? sal[Math.floor(sal.length / 2)] : null;
    const dist = {}; vs.forEach((v) => { const d = v.district || "—"; dist[d] = (dist[d] || 0) + 1; });
    const emp = {}; vs.forEach((v) => { emp[v.employer] = (emp[v.employer] || 0) + 1; });
    const shortReg = (n) => n.replace(/ область| облысы|город |г\. ?/g, "").trim();
    return `<section class="sec" id="stats">
      <header class="sec-head"><p class="eyebrow line">${w("s_title")}</p><h2 class="display sec-title"><span class="ln"><i>${w("s_reg")}</i></span></h2><p class="sec-note line">${w("s_reg_note")}</p></header>
      <div class="sec-body"><div class="bars st-reg">${regs.map((r) => `<div class="barrow line ${/Атырау/.test(r.name) ? "is-me" : ""}"><span class="lbl">${k.esc(shortReg(r.name))}<br><small class="muted">${k.fmt(r.graduates)} · ${lang === "kk" ? "оқуын жалғастырды" : "продолжили учёбу"} ${k.fmtP(r.continued_rate)}%</small></span>
          <div class="track" role="img" aria-label="${k.esc(r.name)}: ${k.fmtP(r.employment_rate)}%"><div class="fill" style="width:${(r.employment_rate / maxR) * 100}%" data-grow></div></div><span class="v num">${k.fmtP(r.employment_rate)}%</span></div>`).join("")}</div>
        <div class="st-two">
          <div><h3 class="st-h">${w("s_trend")}</h3><div class="st-cols" role="img" aria-label="${ty.map((y) => y + ": " + trend[y]).join(", ")}">${ty.map((y) => `<div class="st-col"><span class="num">${k.fmt(trend[y])}</span><i style="height:${(trend[y] / tmax) * 100}%" data-grow-y></i><small>${y}</small></div>`).join("")}</div><p class="small muted">${w("s_trend_note")}</p></div>
          <div><h3 class="st-h">${w("s_nat")}</h3>${nat ? `<dl class="st-nat"><div><dt>${w("s_admitted")}</dt><dd class="num">${k.fmt(nat.admitted)}</dd></div><div><dt>${w("s_enrolled")}</dt><dd class="num">${k.fmt(nat.enrolled)}</dd></div><div><dt>${w("s_graduated")}</dt><dd class="num">${k.fmt(nat.graduated)}</dd></div></dl>` : "—"}<p class="note">${w("s_nat_note")}</p></div>
        </div>
        <h3 class="st-h">${w("s_reg_col")} · ${colleges.length}</h3>
        <ul class="st-colleges">${colleges.map((c) => `<li><span>${k.esc(c.org)}</span><small class="muted">${k.esc(c.langs.join(", "))}${c.qualifications.length ? " · " + k.esc(c.qualifications.join("; ")) : ""}</small></li>`).join("")}</ul>
        <p class="small muted">${w("s_reg_col_note")}</p>
        <h3 class="st-h">${w("s_vac")} · ${vs.length}</h3>
        <div class="st-two">
          <div><p class="small"><b>${w("s_sal")}:</b> ${sal.length} / ${vs.length}${med ? ` · ${w("s_med")} ${k.fmt(med)} ₸` : ""}${sal.length ? ` · ${k.fmt(sal[0])}–${k.fmt(sal[sal.length - 1])} ₸` : ""}</p>
            <p class="small"><b>${w("s_dist")}:</b> ${Object.entries(dist).sort((p, q) => q[1] - p[1]).map(([d, n]) => `${k.esc(d)} ${n}`).join(" · ")}</p></div>
          <ul class="st-emp">${Object.entries(emp).sort((p, q) => q[1] - p[1]).slice(0, 10).map(([e2, n]) => `<li><span>${k.esc(e2)}</span><b class="num">${n}</b></li>`).join("")}</ul>
        </div>
      </div></section>`;
  }
  const FOREIGN = [
    ["IWCF / IADC well control", /IWCF|IADC|Международн[а-яё]* ассоциаци[а-яё]* буровых|well control/i],
    ["OPITO / BOSIET / HUET", /OPITO|BOSIET|HUET/i], ["H2S (сероводород)", /H2S|сероводород/i], ["NEBOSH", /NEBOSH/i],
    ["IEC / МЭК", /\bIEC\b|МЭК/i], ["ATEX / IECEx / взрывозащита", /ATEX|IECEx|взрывозащ/i], ["API", /\bAPI\b/], ["ISO", /\bISO\b/],
    ["WorldSkills", /WorldSkills/i], ["English / ағылшын", /английск|English|ағылшын/i],
  ];
  function foreignHtml() {
    const k = K(); const vs = k.D.vacancies.filter((v) => v.provenance === "real" && !v.duplicate_of);
    const rows = FOREIGN.map(([name, re]) => { const hit = vs.filter((v) => v.lines.some((l) => re.test(l))); return { name, n: hit.length, specs: [...new Set(hit.map((v) => v.specialty))] }; });
    return `<section class="sec sec--white" id="foreign"><header class="sec-head"><p class="eyebrow line">${w("fs_title")}</p><h2 class="display sec-title"><span class="ln"><i>${w("fs_title")}</i></span></h2><p class="sec-note line">${w("fs_lead")}</p></header>
      <div class="sec-body"><table class="ws-table"><thead><tr><th>${w("fs_col")}</th><th class="num">${w("fs_n")} (${vs.length})</th><th></th></tr></thead><tbody>
      ${rows.map((r) => `<tr><td>${k.esc(r.name)}</td><td class="num">${r.n}</td><td class="small muted">${r.n ? r.specs.map((s) => k.esc(k.L((k.D.specialties.find((x) => x.id === s) || {}).short))).join(", ") : w("fs_zero")}</td></tr>`).join("")}</tbody></table></div></section>`;
  }
  function traceHtml() {
    const k = K();
    // first real mention of the top-ranked non-covered skill of the current specialty
    const s = k.skills().find((x) => x.coverage.status !== "covered" && x.mentions.some((m) => m.provenance === "real")) || k.skills()[0];
    if (!s) return "";
    const m = s.mentions.find((x) => x.provenance === "real" && !x.duplicate) || s.mentions[0];
    if (!m) return "";
    const v = k.vacById(m.vacancy) || {};
    const outs = [...s.coverage.covered_by, ...s.coverage.related].slice(0, 3).map((c) => { const mod = k.moduleById(c.module); const o = mod && mod.outcomes.find((x) => x.id === c.outcome); return o ? `${k.mc(mod)} · ${k.oc(o)} — ${k.L(o)}` : c.outcome; });
    const f = k.D.method.gap_factor[s.coverage.status];
    const step = (n, title, body) => `<li class="tr-step line"><span class="tr-n">${k.two(n)}</span><div><p class="eyebrow">${title}</p>${body}</div></li>`;
    return `<section class="sec" id="trace"><header class="sec-head"><p class="eyebrow line">${w("tr_title")}</p><h2 class="display sec-title"><span class="ln"><i>${w("tr_title")}</i></span></h2><p class="sec-note line">${w("tr_lead")}</p></header>
      <div class="sec-body"><ol class="tr">
        ${step(1, w("tr_1"), `<p class="fq">«${k.esc(m.text)}»</p><p class="small muted">${k.esc(m.employer)} · ${k.esc(v.title || "")} · ${v.url ? `<a href="${k.esc(v.url)}" target="_blank" rel="noopener noreferrer">${k.esc(v.source || "enbek.kz")}</a>` : ""}</p>`)}
        ${step(2, w("tr_2"), `<p>${m.terms.map((x) => `<code class="tr-term">${k.esc(x)}</code>`).join(" ")}</p><p class="small muted">${k.esc(JSON.stringify(s.highlight))}</p>`)}
        ${step(3, w("tr_3"), `<p><a href="#/skills/${s.id}"><b>${k.esc(k.L(s.name))}</b></a> — ${s.n_employers} ${k.state.lang === "kk" ? "жұмыс беруші" : "работодателей"}, ${s.n_reviews} ${k.state.lang === "kk" ? "пікір" : "отзывов"}</p>`)}
        ${step(4, w("tr_4"), outs.length ? `<ul class="small">${outs.map((o) => `<li>${k.esc(o)}</li>`).join("")}</ul><p class="small muted">cover: ${k.esc(JSON.stringify((s.rules || {}).cover))} · related: ${k.esc(JSON.stringify((s.rules || {}).related))}</p>` : `<p>—</p><p class="small muted">cover: ${k.esc(JSON.stringify((s.rules || {}).cover))}</p>`)}
        ${step(5, w("tr_5"), `<p>${k.st(s.coverage.status)}</p>`)}
        ${step(6, w("tr_6"), `<p class="num tr-f">(${s.n_employers} + 0,5 × ${s.n_reviews}) × ${k.fmtP(f)} = <b>${k.fmtP(s.priority)}</b> → №${s.rank}</p>`)}
      </ol></div></section>`;
  }

  /* after each render: fill interactive parts and inject sections into existing pages */
  window.KopirAfter = function (route) {
    const main = document.getElementById("main"); const foot = main.querySelector(".foot2");
    const insert = (html) => { if (foot) foot.insertAdjacentHTML("beforebegin", html); };
    if (route === "work") drawWork();
    if (route === "assistant") { drawAssist(); if (window.KopirChat) window.KopirChat.draw(); }
    if (route === "graduates") { insert(statsHtml()); insert(foreignHtml()); }
    if (route === "method") insert(traceHtml());
  };
  V._facts = () => reportFacts(aState());
  V._callAI = callAI;
  V._evidence = evidence;
  V._download = (n, md) => downloadWord(n, md);
  V._test = { parseRegistryText, parseProgramCSV, parseSurveyCSV };
  /* nav labels */
  window.KopirNav = () => ({ work: w("nav_work"), assistant: w("nav_assist") });
})();

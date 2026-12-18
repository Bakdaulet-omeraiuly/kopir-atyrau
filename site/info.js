/* Көпір — "i" explanations next to short labels.
   Finds labels by their visible text (kk or ru), adds a small "i" button after them,
   and opens a short explanation on click. Works on every page, including parts
   that are redrawn later (workspace, assistant), via a MutationObserver. */
(function () {
  "use strict";

  // labels: every visible spelling (kk + ru) that should get this explanation
  const G = [
    { labels: ["Жұмыс берушілер", "Түрлі жұмыс берушілер", "Работодатели", "Разных работодателей"],
      kk: "Осы дағдыны вакансия мәтінінде сұраған әртүрлі ұйымдар саны. Бір компанияның бірнеше хабарландыруы бір рет саналады.",
      ru: "Сколько разных организаций упомянули этот навык в тексте вакансии. Несколько объявлений одной компании считаются один раз." },
    { labels: ["Тәлімгер пікірлері", "Отзывов наставников", "Отзывы"],
      kk: "Практика тәлімгерлерінің түлектер туралы пікірлерінде дағды неше рет аталғаны. Бұл — оқу мысалы (синтетикалық), ұйымдар ойдан алынған.",
      ru: "Сколько раз навык упомянут в отзывах наставников практики о выпускниках. Это учебный пример (синтетика), организации вымышленные." },
    { labels: ["Басымдық", "Приоритет"],
      kk: "Қай дағдыны бірінші қосу керегін көрсетеді. Есеп: (жұмыс берушілер + 0,5 × пікірлер) × коэффициент. Коэффициент: бағдарламада жоқ — 1,0; ішінара — 0,6; бар — 0,1. Жұмыс үстелінде сауалнаманы қоссаңыз, дағдыны 4–5 деп бағалаған кәсіпорындар да пікір ретінде (0,5) қосылады.",
      ru: "Показывает, какой навык добавлять первым. Расчёт: (работодатели + 0,5 × отзывы) × коэффициент. Коэффициент: нет в программе — 1,0; частично — 0,6; есть — 0,1. Если в рабочем столе включить опрос, предприятия с оценкой 4–5 добавляются как отзывы (0,5)." },
    { labels: ["Бағдарламада", "В программе"],
      kk: "Дағды колледж бағдарламасының оқыту нәтижелерінде қаншалықты бар: бар, ішінара бар немесе жоқ.",
      ru: "Насколько навык есть в результатах обучения программы колледжа: есть, частично или нет." },
    { labels: ["Бағдарламада жоқ", "Нет в программе"],
      kk: "Бағдарламаның бірде-бір оқыту нәтижесінде бұл дағды да, оған жақын тақырып та табылмады. Бұл — олқылық.",
      ru: "Ни в одном результате обучения нет ни этого навыка, ни близкой темы. Это разрыв." },
    { labels: ["Ішінара бар", "Частично"],
      kk: "Бағдарламада жақын тақырып бар, бірақ жұмыс беруші сұрайтын нақты іскерлік жоқ. Мысалы, «автоматика» бар, ал «ПЛК ақауын табу» жоқ.",
      ru: "В программе есть близкая тема, но нет конкретного умения, которое просит работодатель. Например, «автоматика» есть, а «поиск неисправности ПЛК» — нет." },
    { labels: ["Бағдарламада бар", "Есть в программе"],
      kk: "Дағды бағдарламаның кемінде бір оқыту нәтижесінде анық жазылған.",
      ru: "Навык явно записан хотя бы в одном результате обучения программы." },
    { labels: ["Нақты", "Реальные"],
      kk: "Enbek.kz сайтынан алынған шын вакансиялар немесе ресми құжаттан алынған деректер.",
      ru: "Настоящие вакансии с Enbek.kz или данные из официального документа." },
    { labels: ["Мысал", "Пример"],
      kk: "Оқу мысалы (синтетикалық дерек). Нақты деректер жетпеген жерде әдісті көрсету үшін қосылған, санақта бөлек белгіленеді.",
      ru: "Учебный пример (синтетические данные). Добавлен там, где реальных данных мало, чтобы показать метод; в подсчётах помечен отдельно." },
    { labels: ["Дубльсіз вакансиялар", "Вакансиялар (дубльсіз)", "Вакансий без дублей", "Вакансий (без дублей)"],
      kk: "Бірдей мәтінмен қайта жарияланған хабарландырулар бір рет қана саналады.",
      ru: "Объявления, опубликованные повторно с тем же текстом, считаются один раз." },
    { labels: ["Олқылықтар", "Разрывы"],
      kk: "Жұмыс берушілер сұрайтын, бірақ бағдарламада жоқ немесе ішінара ғана бар дағдылар саны.",
      ru: "Сколько навыков работодатели просят, а в программе их нет или есть только частично." },
    { labels: ["Сұранысты жабу", "Закрытие спроса"],
      kk: "Бағдарлама жұмыс беруші сұранысының қанша пайызын жабады. Әр дағды сұранысына қарай салмақталады: бар = 1, ішінара = 0,5, жоқ = 0.",
      ru: "Какую долю спроса работодателей закрывает программа. Каждый навык взвешен по спросу: есть = 1, частично = 0,5, нет = 0." },
    { labels: ["Сұраныс", "Спрос"],
      kk: "Дағдының салмағы: жұмыс берушілер саны + 0,5 × тәлімгер пікірлері.",
      ru: "Вес навыка: число работодателей + 0,5 × отзывы наставников." },
    { labels: ["Бастапқы", "Исходно"],
      kk: "Қазіргі бағдарлама, ешқандай өзгеріссіз.",
      ru: "Текущая программа без изменений." },
    { labels: ["Сценарий"],
      kk: "Сіз қосқан немесе алып тастаған оқыту нәтижелерінен кейінгі бағдарлама. Бастапқы бағдарлама өзгермейді.",
      ru: "Программа после ваших добавлений и удалений. Исходная программа не меняется." },
    { labels: ["Сағат", "Часы"],
      kk: "Модуль сағаттары. Жаңа нәтиже қосқанда сағат көбейеді — жалпы бюджеттен асса, басқа модульден алу керек.",
      ru: "Часы модуля. При добавлении результата часы растут — если бюджет превышен, часы нужно взять из другого модуля." },
    { labels: ["Жұмыс берушілердің сөзі", "Что пишут работодатели"],
      kk: "Вакансия мәтінінен сөзбе-сөз алынған үзінділер — дағдының дәлелі.",
      ru: "Дословные фрагменты из текста вакансий — доказательство навыка." },
    { labels: ["Дағды паспорты", "Паспорт навыка"],
      kk: "Дағдының қысқаша сипаттамасы: қанша жұмыс беруші сұрайды, қай модуль жаңартылады, қанша сағат керек.",
      ru: "Краткая карточка навыка: сколько работодателей просят, какой модуль обновить, сколько часов нужно." },
    { labels: ["Жаңартылатын модуль", "Модуль для обновления"],
      kk: "Ұсынылған жаңа оқыту нәтижесі қосылатын кәсіби модуль (ПМ).",
      ru: "Профессиональный модуль (ПМ), в который добавляется предложенный результат обучения." },
    { labels: ["Тексеру", "Проверка"],
      kk: "Оқу стендінде студент дағдыны меңгергенін көрсететін практикалық тапсырма.",
      ru: "Практическое задание на учебном стенде, которым студент показывает освоение навыка." },
    { labels: ["Критерийлер", "Критерии"],
      kk: "Тапсырма орындалды деп санау үшін не тексеріледі.",
      ru: "Что проверяется, чтобы засчитать выполнение задания." },
    { labels: ["Орташа балл", "Средний балл"],
      kk: "Студенттердің модуль бойынша орташа бағасы (100 балдық шкала). Колледж бағалары — оқу мысалы (синтетикалық).",
      ru: "Средняя оценка студентов по модулю (шкала 100 баллов). Оценки колледжа — учебный пример (синтетика)." },
    { labels: ["Жұмысқа орналасты", "Трудоустроены"],
      kk: "Колледжді бітіргеннен кейін жұмысқа орналасқан түлектердің үлесі. Дереккөз: Ұлттық статистика бюросы.",
      ru: "Доля выпускников, трудоустроенных после колледжа. Источник: Бюро национальной статистики." },
    { labels: ["Оқуын жалғастырды", "Продолжили обучение"],
      kk: "Колледжден кейін жоғары оқу орнына түскен түлектердің үлесі. Дереккөз: Ұлттық статистика бюросы.",
      ru: "Доля выпускников, поступивших в вуз после колледжа. Источник: Бюро национальной статистики." },
    { labels: ["Ресми статистика", "Официальная статистика"],
      kk: "Ұлттық статистика бюросының ашық кестелері (ТжКБ, 2025/2026 оқу жылы).",
      ru: "Открытые таблицы Бюро национальной статистики (ТиПО, 2025/2026 учебный год)." },
    { labels: ["Колледж ішінде", "Внутри колледжа"],
      kk: "Бір колледждің бағалары мен түлектері. Бұл — оқу мысалы (синтетикалық): нақты колледж өз CSV файлын жүктей алады.",
      ru: "Оценки и выпускники одного колледжа. Это учебный пример (синтетика): реальный колледж может загрузить свой CSV." },
    { labels: ["Халықаралық стандарттар (анықтама)", "Международные стандарты (справочно)"],
      kk: "IWCF, OPITO, BOSIET сияқты шетелдік стандарттар вакансияларда қанша рет аталғаны. Тек анықтама үшін, басымдыққа әсер етпейді.",
      ru: "Сколько раз в вакансиях упомянуты зарубежные стандарты (IWCF, OPITO, BOSIET и др.). Только для справки, на приоритет не влияет." },
    { labels: ["Табылған термин", "Найденный термин"],
      kk: "Вакансия жолынан ереже тапқан кілт сөз. Осы сөз бойынша жол дағдыға жатқызылады.",
      ru: "Ключевое слово, которое правило нашло в строке вакансии. По нему строка относится к навыку." },
    { labels: ["Мәртебе", "Статус"],
      kk: "Дағдының бағдарламадағы жағдайы: бар, ішінара бар немесе жоқ.",
      ru: "Положение навыка в программе: есть, частично или нет." },
  ];

  const norm = (s) => s.replace(/\s+/g, " ").trim().toLowerCase();
  const MAP = new Map();
  G.forEach((g, i) => g.labels.forEach((l) => MAP.set(norm(l), i)));
  const lang = () => (document.documentElement.lang === "ru" ? "ru" : "kk");
  const ARIA = { kk: "Түсіндірме", ru: "Пояснение" };

  // text that belongs to the element itself (ignores numbers in <b> and existing i-buttons)
  function ownText(el) {
    let s = "";
    el.childNodes.forEach((n) => { if (n.nodeType === 3) s += n.textContent; });
    return norm(s.replace(/^[\d\s.,%№—–-]+/, ""));
  }

  const SKIP = "a, button, summary, select, option, label, input, textarea, .info-pop, .cursor, .nav, .menu, h1, h2, h3, .ws-mod, .st-bars";

  function scan(root) {
    const scope = root || document.querySelector("main");
    if (!scope) return;
    // each explanation once per page: at the first place its label appears
    const used = new Set([...scope.querySelectorAll(".info-i")].map((b) => b.dataset.info));
    scope.querySelectorAll("span, p, th, b, dt, div, em, small, strong").forEach((el) => {
      if (el.dataset.infoDone) return;
      if (el.closest(SKIP)) return;
      if (el.querySelector(".info-i")) return;
      // only short labels; long sentences never get a button
      const txt = ownText(el);
      if (!txt || txt.length > 48) return;
      const i = MAP.get(txt);
      if (i === undefined || used.has(String(i))) return;
      used.add(String(i));
      el.dataset.infoDone = "1";
      const b = document.createElement("button");
      b.type = "button";
      b.className = "info-i";
      b.dataset.info = String(i);
      b.setAttribute("aria-label", ARIA[lang()]);
      b.setAttribute("aria-expanded", "false");
      b.textContent = "i";
      // glue the button to the last word so it never wraps onto a line by itself
      const tn = [...el.childNodes].filter((n) => n.nodeType === 3 && n.textContent.trim()).pop();
      if (tn) {
        const t = tn.textContent.replace(/\s+$/, "");
        const cut = t.lastIndexOf(" ") + 1;
        const wrap = document.createElement("span");
        wrap.className = "info-wrap";
        wrap.textContent = t.slice(cut);
        wrap.appendChild(b);
        tn.textContent = t.slice(0, cut);
        tn.after(wrap);
      } else el.appendChild(b);
    });
  }

  // one popover for the whole page
  let pop = null, owner = null;
  function close() {
    if (!pop) return;
    pop.hidden = true;
    if (owner) { owner.setAttribute("aria-expanded", "false"); owner = null; }
  }
  function open(btn) {
    if (!pop) {
      pop = document.createElement("div");
      pop.className = "info-pop";
      pop.id = "info-pop";
      pop.setAttribute("role", "tooltip");
      document.body.appendChild(pop);
    }
    if (owner === btn && !pop.hidden) { close(); return; }
    close();
    const g = G[+btn.dataset.info];
    pop.textContent = g[lang()];
    pop.hidden = false;
    owner = btn;
    btn.setAttribute("aria-expanded", "true");
    btn.setAttribute("aria-describedby", "info-pop");
    place();
  }
  function place() {
    if (!pop || pop.hidden || !owner) return;
    const r = owner.getBoundingClientRect();
    const w = Math.min(320, innerWidth - 24);
    pop.style.width = w + "px";
    let x = r.left + r.width / 2 - w / 2;
    x = Math.max(12, Math.min(x, innerWidth - w - 12));
    let y = r.bottom + 8;
    const h = pop.offsetHeight;
    if (y + h > innerHeight - 12) y = Math.max(12, r.top - h - 8);
    pop.style.left = x + "px";
    pop.style.top = y + "px";
  }

  document.addEventListener("click", (e) => {
    const b = e.target.closest && e.target.closest(".info-i");
    if (b) { e.preventDefault(); e.stopPropagation(); open(b); return; }
    if (pop && !pop.hidden && !e.target.closest(".info-pop")) close();
  }, true);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });
  addEventListener("scroll", () => { if (pop && !pop.hidden) close(); }, { passive: true });
  addEventListener("resize", close);
  addEventListener("hashchange", close);

  // run after every render and after partial redraws
  let queued = false;
  const run = () => { if (queued) return; queued = true; requestAnimationFrame(() => { queued = false; scan(); }); };
  function start() {
    run();
    const main = document.querySelector("main");
    if (main) new MutationObserver(run).observe(main, { childList: true, subtree: true });
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
  else start();

  window.KopirInfo = { scan, glossary: G };
})();

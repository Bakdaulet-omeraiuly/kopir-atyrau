/* Көпір — assistant: conversation (B) and lesson plan (C).
   Facts come from the rule engine (KopirViews._facts); the AI only writes text around them.
   Conversation and plans are kept in this browser (localStorage), per specialty. */
(function () {
  const K = () => window.Kopir, V = () => window.KopirViews;
  const T = {
    kk: {
      c_t: "Бағдарлама туралы сұхбат", c_note: "Көмекші алдыңғы сұрақтарыңызды есте сақтайды. Жауаптар тек сайттағы деректерге сүйенеді; дәйексөзден кейін вакансияның түпнұсқасына сілтеме тұрады.",
      c_ph: "Сұрағыңызды жазыңыз…", c_send: "Жіберу", c_clear: "Сұхбатты тазалау", c_wait: "Көмекші жазып жатыр…", c_you: "Сіз", c_ai: "Көмекші",
      c_off: "AI қосылмаған: серверде OPENAI_API_KEY жоқ. Есеп пен сабақ жоспары AI-сыз да жұмыс істейді.", c_err: "Қате: {e}", c_src: "вакансия",
      c_label: "AI мәтіні: сандар мен дәйексөздер ережелік қозғалтқыштан, бірақ әр тұжырымды тексеріңіз.", c_word: "Сұхбатты Word-қа",
      c_sugg: ["Бірінші қай олқылықты жабу керек және неге?", "{s} бойынша жұмыс берушілер нақты не жазады?", "Сағатты қай модульден алған дұрыс?", "Өндірістік кеңеске қандай дәлел ұсынамын?"],
      l_t: "Сабақ жоспары", l_note: "Жаңа оқыту нәтижесі үшін сабақтардың қаңқасы: тақырыптар, сағаттар, стенд тапсырмасы, бағалау және видео. 1 сабақ = 2 академиялық сағат. Бұл — жоба: оқытушы өзгертеді.",
      l_pick: "Дағды (бағдарламада жоқ немесе ішінара)", l_none: "Бұл мамандықта жаңа нәтиже қажет ететін дағды жоқ.", l_mod: "Модуль", l_out: "Оқыту нәтижесі", l_hours: "Сағат",
      l_th: "Теория", l_pr: "Практика", l_n: "Сабақ {n}", l_topic: "Тақырып", l_vid: "Видео", l_task: "Стенд тапсырмасы", l_crit: "Бағалау критерийлері",
      l_p1: "Қауіпсіздік нұсқамасы, стендпен танысу, оқытушының көрсетілімі", l_p2: "Студенттер тапсырманы орындайды (жұппен)", l_p3: "Тексеру: критерийлер бойынша бағалау, қателерді талдау",
      l_ai: "AI-мен толықтыру (мақсат, әрекеттер, сұрақтар)", l_word: "Жоспарды Word-қа", l_ev: "Неге бұл тақырып: жұмыс берушілер сөзі", l_h: "сағ.",
    },
    ru: {
      c_t: "Диалог о программе", c_note: "Помощник помнит ваши предыдущие вопросы. Ответы опираются только на данные сайта; после цитаты стоит ссылка на исходную вакансию.",
      c_ph: "Напишите вопрос…", c_send: "Отправить", c_clear: "Очистить диалог", c_wait: "Помощник пишет…", c_you: "Вы", c_ai: "Помощник",
      c_off: "AI не подключён: на сервере нет OPENAI_API_KEY. Отчёт и план занятий работают и без AI.", c_err: "Ошибка: {e}", c_src: "вакансия",
      c_label: "Текст AI: числа и цитаты из движка правил, но проверяйте каждое утверждение.", c_word: "Диалог в Word",
      c_sugg: ["Какой пробел закрывать первым и почему?", "Что именно пишут работодатели про «{s}»?", "Из какого модуля лучше взять часы?", "Какие доказательства показать индустриальному совету?"],
      l_t: "План занятий", l_note: "Каркас занятий для нового результата обучения: темы, часы, задание на стенде, оценивание и видео. 1 занятие = 2 академических часа. Это черновик: преподаватель меняет его.",
      l_pick: "Навык (нет в программе или частично)", l_none: "В этой специальности нет навыков, которым нужен новый результат.", l_mod: "Модуль", l_out: "Результат обучения", l_hours: "Часы",
      l_th: "Теория", l_pr: "Практика", l_n: "Занятие {n}", l_topic: "Тема", l_vid: "Видео", l_task: "Задание на стенде", l_crit: "Критерии оценивания",
      l_p1: "Инструктаж по безопасности, знакомство со стендом, показ преподавателя", l_p2: "Студенты выполняют задание (в парах)", l_p3: "Проверка: оценка по критериям, разбор ошибок",
      l_ai: "Дополнить с AI (цель, действия, вопросы)", l_word: "План в Word", l_ev: "Почему эта тема: слова работодателей", l_h: "ч.",
    },
  };
  const c = (key, vars) => { let s = (T[K().state.lang] || T.kk)[key]; if (vars && typeof s === "string") Object.keys(vars).forEach((v) => { s = s.split("{" + v + "}").join(vars[v]); }); return s; };
  const CKEY = () => "kopir.chat." + K().state.spec, LKEY = () => "kopir.lesson." + K().state.spec;
  const load = (key, d) => { try { return JSON.parse(localStorage.getItem(key) || "null") || d; } catch (e) { return d; } };
  const save = (key, v) => localStorage.setItem(key, JSON.stringify(v));

  /* text from the AI: escape, then turn [V:id] into a link to the real posting (ids not in the data are dropped) */
  function rich(text) {
    const k = K();
    return k.esc(text).replace(/\[V:([\w-]+)\]/g, (m, id) => {
      const v = k.vacById(id);
      if (!v) return "";
      return v.url ? ` <a class="cv" href="${k.esc(v.url)}" target="_blank" rel="noopener noreferrer">${c("c_src")} · ${k.esc(v.employer || "")}</a>` : ` <span class="cv">${c("c_src")} · ${k.esc(v.employer || "")}</span>`;
    }).split(/\n{2,}/).map((p) => `<p>${p.replace(/\n/g, "<br>")}</p>`).join("");
  }

  /* ---------- B: conversation ---------- */
  function drawChat() {
    const el = document.getElementById("as-chat"); if (!el) return;
    const k = K(), msgs = load(CKEY(), []);
    const top = k.skills().find((s) => s.coverage.status !== "covered");
    const sugg = c("c_sugg").map((q) => q.replace("{s}", top ? k.SN(top) : ""));
    el.innerHTML = `<div class="cx">
      <header class="cx-head"><h2 class="display">${c("c_t")}</h2><p class="small muted">${c("c_note")}</p></header>
      <div class="cx-log" id="cx-log" role="log" aria-live="polite">${msgs.map(bubble).join("")}</div>
      <div class="cx-sugg">${sugg.map((q) => `<button type="button" class="chip" data-cx-q="${k.esc(q)}">${k.esc(q)}</button>`).join("")}</div>
      <form class="cx-form" id="cx-form"><textarea id="cx-in" rows="2" maxlength="600" placeholder="${c("c_ph")}" aria-label="${c("c_ph")}"></textarea>
        <button class="btn btn-sm" type="submit">${c("c_send")} ${k.IC.arrow}</button></form>
      ${msgs.length ? `<div class="btn-row"><button type="button" class="btn btn-ghost btn-sm" data-cx="word">${k.IC.download} ${c("c_word")}</button><button type="button" class="btn btn-ghost btn-sm" data-cx="clear">${c("c_clear")}</button></div>` : ""}
      <p class="small muted">${c("c_label")}</p></div>`;
    const log = document.getElementById("cx-log"); log.scrollTop = log.scrollHeight;
  }
  function bubble(m) {
    const k = K();
    return `<div class="cx-m ${m.role === "user" ? "is-me" : "is-ai"} ${m.kind ? "is-" + m.kind : ""}"><span class="cx-who">${m.role === "user" ? c("c_you") : c("c_ai")}</span>${m.role === "user" ? `<p>${k.esc(m.text)}</p>` : rich(m.text)}</div>`;
  }
  let busy = false;
  async function ask(q) {
    q = (q || "").trim(); if (!q || busy) return;
    busy = true;
    const msgs = load(CKEY(), []);
    const history = msgs.filter((m) => !m.kind).slice(-8);
    msgs.push({ role: "user", text: q }); save(CKEY(), msgs.slice(-40)); drawChat();
    const log = document.getElementById("cx-log");
    log.insertAdjacentHTML("beforeend", `<div class="cx-m is-ai is-wait"><span class="cx-who">${c("c_ai")}</span><p>${c("c_wait")}</p></div>`); log.scrollTop = log.scrollHeight;
    let reply;
    try {
      const j = await V()._callAI("chat", { facts: V()._facts(), question: q, history });
      reply = j.off ? { role: "assistant", text: c("c_off"), kind: "note" } : { role: "assistant", text: j.text };
    } catch (e) { reply = { role: "assistant", text: c("c_err", { e: e.message }), kind: "note" }; }
    const m2 = load(CKEY(), []); m2.push(reply); save(CKEY(), m2.slice(-40));
    busy = false; drawChat();
    const inp = document.getElementById("cx-in"); if (inp) inp.focus();
  }
  function chatMd() {
    const k = K();
    const strip = (t) => t.replace(/\[V:([\w-]+)\]/g, (m, id) => { const v = k.vacById(id); return v && v.url ? ` (${v.url})` : ""; });
    return [`# ${c("c_t")}: ${k.spec().code} ${k.L(k.spec().name)}`, ""].concat(load(CKEY(), []).map((m) => `**${m.role === "user" ? c("c_you") : c("c_ai")}:** ${strip(m.text)}\n`)).concat(["", `_${c("c_label")}_`]).join("\n");
  }

  /* ---------- C: lesson plan ---------- */
  function lessonModel(skillId) {
    const k = K(), s = k.D.skills.find((x) => x.id === skillId); if (!s || !s.proposal) return null;
    const p = s.proposal, topics = k.L(p.topics), vids = s.videos || [];
    const nT = Math.max(1, Math.round(p.hours.theory / 2)), nP = Math.max(1, Math.round(p.hours.practice / 2));
    const lessons = [];
    for (let i = 0; i < nT; i++) {
      const tp = topics.filter((_, j) => j % nT === i);
      lessons.push({ kind: "th", hours: 2, topics: tp.length ? tp : [topics[i % topics.length]], video: vids.length ? vids[i % vids.length] : null });
    }
    for (let i = 0; i < nP; i++) {
      const step = nP === 1 ? "l_p2" : i === 0 ? "l_p1" : i === nP - 1 ? "l_p3" : "l_p2";
      lessons.push({ kind: "pr", hours: 2, step, task: k.L(p.lab_task), criteria: i === nP - 1 ? k.L(p.criteria) : null });
    }
    return { s, p, lessons, mod: k.moduleById(p.module_hint) };
  }
  function drawLesson() {
    const el = document.getElementById("as-lesson"); if (!el) return;
    const k = K(), st = load(LKEY(), {});
    const cands = k.skills().filter((s) => s.coverage.status !== "covered" && s.proposal);
    if (!cands.length) { el.innerHTML = `<p class="as-p">${c("l_none")}</p>`; return; }
    const id = cands.some((s) => s.id === st.skill) ? st.skill : cands[0].id;
    const m = lessonModel(id), ev = V()._evidence(id, 2);
    el.innerHTML = `<div class="lp">
      <header class="cx-head"><h2 class="display">${c("l_t")}</h2><p class="small muted">${c("l_note")}</p></header>
      <label class="lp-pick">${c("l_pick")}<select id="lp-skill">${cands.map((s) => `<option value="${s.id}" ${s.id === id ? "selected" : ""}>${k.esc(k.SN(s))}</option>`).join("")}</select></label>
      <dl class="lp-meta"><div><dt>${c("l_mod")}</dt><dd>${k.esc(k.mc(m.mod))}</dd></div><div><dt>${c("l_out")}</dt><dd>${k.esc(k.L(m.p.outcome))}</dd></div>
        <div><dt>${c("l_hours")}</dt><dd>${m.p.hours.theory + m.p.hours.practice} (${c("l_th")} ${m.p.hours.theory} · ${c("l_pr")} ${m.p.hours.practice})</dd></div></dl>
      ${ev.length ? `<div class="lp-ev"><p class="eyebrow">${c("l_ev")}</p>${ev.map((e) => `<p class="fq">«${k.esc(e.text)}» <span class="small muted">— ${k.esc(e.employer)}</span></p>`).join("")}</div>` : ""}
      <ol class="lp-list">${m.lessons.map((l, i) => `<li class="lp-l is-${l.kind}"><p class="lp-n"><b>${c("l_n", { n: i + 1 })}</b><span>${l.kind === "th" ? c("l_th") : c("l_pr")} · ${l.hours} ${c("l_h")}</span></p>
        ${l.kind === "th" ? `<p><b>${c("l_topic")}:</b> ${l.topics.map(k.esc).join("; ")}</p>${l.video ? `<p class="small"><b>${c("l_vid")}:</b> <a href="https://www.youtube.com/watch?v=${k.esc(l.video.id)}" target="_blank" rel="noopener noreferrer">${k.esc(l.video.title)}</a> <span class="muted">· ${k.esc(l.video.channel)}</span></p>` : ""}`
          : `<p>${c(l.step)}</p><p class="small"><b>${c("l_task")}:</b> ${k.esc(l.task)}</p>${l.criteria ? `<p class="small"><b>${c("l_crit")}:</b> ${l.criteria.map(k.esc).join("; ")}</p>` : ""}`}</li>`).join("")}</ol>
      <div class="btn-row"><button type="button" class="btn btn-sm" data-lp="ai">${c("l_ai")}</button><button type="button" class="btn btn-ghost btn-sm" data-lp="word">${k.IC.download} ${c("l_word")}</button></div>
      <div id="lp-ai" class="as-ai" role="status" aria-live="polite">${st.ai && st.ai[id] ? `<p class="small muted">${c("c_label")}</p>${rich(st.ai[id])}` : ""}</div></div>`;
  }
  function lessonFacts(m) {
    const k = K();
    return { lang: k.state.lang, specialty: `${k.spec().code} ${k.spec().official_name_ru}`, skill: k.SN(m.s), module: k.mc(m.mod), outcome: k.L(m.p.outcome),
      lessons: m.lessons.map((l, i) => ({ n: i + 1, type: l.kind === "th" ? "theory" : "practice", hours: l.hours, topics: l.topics || null, stage: l.step ? c(l.step) : null, bench_task: l.task || null, criteria: l.criteria || null, video: l.video ? l.video.title : null })),
      employer_evidence: V()._evidence(m.s.id, 3) };
  }
  function lessonMd(m, ai) {
    const k = K();
    const L = [`# ${c("l_t")}: ${k.SN(m.s)}`, `**${c("l_mod")}:** ${k.mc(m.mod)}`, `**${c("l_out")}:** ${k.L(m.p.outcome)}`, `**${c("l_hours")}:** ${m.p.hours.theory + m.p.hours.practice}`, ""];
    m.lessons.forEach((l, i) => {
      L.push(`## ${c("l_n", { n: i + 1 })} — ${l.kind === "th" ? c("l_th") : c("l_pr")}, ${l.hours}`);
      if (l.kind === "th") { L.push(`- ${c("l_topic")}: ${l.topics.join("; ")}`); if (l.video) L.push(`- ${c("l_vid")}: ${l.video.title} — https://www.youtube.com/watch?v=${l.video.id}`); }
      else { L.push(`- ${c(l.step)}`, `- ${c("l_task")}: ${l.task}`); if (l.criteria) L.push(`- ${c("l_crit")}: ${l.criteria.join("; ")}`); }
      L.push("");
    });
    if (ai) L.push("## AI", ai.replace(/\[V:[\w-]+\]/g, ""), "", `_${c("c_label")}_`);
    return L.join("\n");
  }

  document.addEventListener("submit", (e) => { if (e.target.id !== "cx-form") return; e.preventDefault(); const i = document.getElementById("cx-in"); ask(i.value); });
  document.addEventListener("keydown", (e) => { if (e.target.id === "cx-in" && e.key === "Enter" && !e.shiftKey) { e.preventDefault(); ask(e.target.value); } });
  document.addEventListener("change", (e) => { if (e.target.id !== "lp-skill") return; const st = load(LKEY(), {}); st.skill = e.target.value; save(LKEY(), st); drawLesson(); });
  document.addEventListener("click", async (e) => {
    const q = e.target.closest("[data-cx-q]"); if (q) { ask(q.dataset.cxQ); return; }
    const b = e.target.closest("[data-cx]");
    if (b && b.dataset.cx === "clear") { localStorage.removeItem(CKEY()); drawChat(); return; }
    if (b && b.dataset.cx === "word") { V()._download(`dialog_${K().state.spec}.doc`, chatMd()); return; }
    const l = e.target.closest("[data-lp]"); if (!l) return;
    const st = load(LKEY(), {}); const sel = document.getElementById("lp-skill"); const m = lessonModel(sel.value);
    if (l.dataset.lp === "word") { V()._download(`lesson_plan_${m.s.id}.doc`, lessonMd(m, st.ai && st.ai[m.s.id])); return; }
    const box = document.getElementById("lp-ai"); box.textContent = c("c_wait"); l.disabled = true;
    try {
      const j = await V()._callAI("lesson", { facts: lessonFacts(m) });
      if (j.off) box.innerHTML = `<p class="note">${c("c_off")}</p>`;
      else { st.ai = st.ai || {}; st.ai[m.s.id] = j.text; save(LKEY(), st); box.innerHTML = `<p class="small muted">${c("c_label")}</p>${rich(j.text)}`; }
    } catch (err) { box.textContent = c("c_err", { e: err.message }); }
    finally { l.disabled = false; }
  });

  window.KopirChat = { draw() { drawChat(); drawLesson(); }, _lessonModel: lessonModel };
})();

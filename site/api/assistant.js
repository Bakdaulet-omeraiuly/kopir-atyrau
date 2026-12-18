// Vercel serverless function: AI text for the methodologist assistant.
// The key is read from the OPENAI_API_KEY environment variable (set in the Vercel dashboard);
// it is never sent to the browser. Without a key the function answers 503 and the page
// falls back to the rule-engine report, which works on its own.
// The model only writes text from the facts it is given; all numbers come from the page's rule engine.

const MODEL = process.env.OPENAI_MODEL || "gpt-6.1-terra";
const MAX_BODY = 60000;

const SYSTEM = `You help a methodologist of a Kazakhstan technical college (TVET) improve a curriculum.
You receive FACTS computed by a deterministic rule engine: demand-weighted coverage, skills with status
(covered / partial / gap), number of employers, verbatim evidence lines from real Atyrau job postings,
proposed learning outcomes, and the college's answers (equipment, practice base, dual training,
teacher internships, hours reserve).
Rules:
- Use ONLY the facts. Never invent numbers, employers, standards, laws or equipment.
- Do not change any number; quote them as given.
- When you cite evidence, quote it verbatim in «» and name the employer.
- If the facts do not answer the question, say so plainly.
- Write in the language given by "lang" (kk = Kazakh, ru = Russian). Plain text, short paragraphs, no markdown headings.
- Keep it practical: what to change in which module, how to check it, what the college must arrange.
- employer_names lists every employer; those NOT in employer_names_real come from synthetic demo postings: whenever you name one, add «(мысал)» in Kazakh or «(пример)» in Russian. Never present them as real companies.
- Evidence items carry a vacancy id. Right after a quoted evidence line write its id as [V:<id>], exactly as given. Never write an id that is not in the facts.`;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ error: "method" }); return; }
  const key = process.env.OPENAI_API_KEY;
  if (!key) { res.status(503).json({ error: "no_key" }); return; }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== "object") { res.status(400).json({ error: "body" }); return; }
  const raw = JSON.stringify(body);
  if (raw.length > MAX_BODY) { res.status(413).json({ error: "too_large" }); return; }
  const mode = ["qa", "chat", "lesson"].includes(body.mode) ? body.mode : "report";
  const question = String(body.question || "").slice(0, 600);
  if ((mode === "qa" || mode === "chat") && !question.trim()) { res.status(400).json({ error: "question" }); return; }
  const history = Array.isArray(body.history) ? body.history.slice(-8).map((m) => `${m.role === "assistant" ? "ASSISTANT" : "METHODOLOGIST"}: ${String(m.text || "").slice(0, 1500)}`).join("\n\n") : "";

  const TASKS = {
    report: "Write a short explanatory note (150-250 words) for the Industrial council: the current coverage, the three main gaps with one quoted evidence line each, and what to change, adapted to the college's answers.",
    qa: `Answer the methodologist's question using only the facts. Question: ${question}`,
    chat: `You are in a conversation with the methodologist. Earlier turns are given as HISTORY. Answer the last question using only the facts; refer back to earlier turns when relevant. Keep answers under 220 words. If the question is outside the facts, say what data would be needed.\n\nHISTORY:\n${history || "(none)"}\n\nQUESTION: ${question}`,
    lesson: "FACTS contain a lesson plan skeleton for one new learning outcome (lessons with hours, topics, the bench task, assessment criteria, videos). For EACH lesson, in order, write: the lesson goal (one sentence), 2-4 activities for students, and 2 check questions. Use only the topics, task and criteria given; do not add equipment or standards that are not in the facts. Format: 'Сабақ N' / 'Занятие N' on its own line, then short lines.",
  };
  const task = TASKS[mode];

  try {
    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: MODEL,
        instructions: SYSTEM,
        input: `${task}\n\nFACTS (JSON):\n${JSON.stringify(body.facts || {})}`,
        max_output_tokens: mode === "lesson" ? 2200 : 1200,
      }),
    });
    const j = await r.json();
    if (!r.ok) { res.status(502).json({ error: (j.error && j.error.message) || `upstream ${r.status}` }); return; }
    let text = j.output_text;
    if (!text && Array.isArray(j.output)) {
      text = j.output.flatMap((o) => (o.content || [])).filter((c) => c.type === "output_text").map((c) => c.text).join("\n");
    }
    res.status(200).json({ text: (text || "").trim(), model: j.model || MODEL });
  } catch (e) {
    res.status(502).json({ error: "upstream" });
  }
};

// Vercel serverless function: AI text for the methodologist assistant.
// The key is read from the OPENAI_API_KEY environment variable (set in the Vercel dashboard);
// it is never sent to the browser. Without a key the function answers 503 and the page
// falls back to the rule-engine report, which works on its own.
// The model only writes text from the facts it is given; all numbers come from the page's rule engine.

const MODEL = process.env.OPENAI_MODEL || "gpt-6.1-terra";
const MAX_BODY = 40000;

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
- Keep it practical: what to change in which module, how to check it, what the college must arrange.`;

module.exports = async function handler(req, res) {
  if (req.method !== "POST") { res.status(405).json({ error: "method" }); return; }
  const key = process.env.OPENAI_API_KEY;
  if (!key) { res.status(503).json({ error: "no_key" }); return; }

  let body = req.body;
  if (typeof body === "string") { try { body = JSON.parse(body); } catch (e) { body = null; } }
  if (!body || typeof body !== "object") { res.status(400).json({ error: "body" }); return; }
  const raw = JSON.stringify(body);
  if (raw.length > MAX_BODY) { res.status(413).json({ error: "too_large" }); return; }
  const mode = body.mode === "qa" ? "qa" : "report";
  const question = String(body.question || "").slice(0, 400);
  if (mode === "qa" && !question.trim()) { res.status(400).json({ error: "question" }); return; }

  const task = mode === "report"
    ? "Write a short explanatory note (150-250 words) for the Industrial council: the current coverage, the three main gaps with one quoted evidence line each, and what to change, adapted to the college's answers."
    : `Answer the methodologist's question using only the facts. Question: ${question}`;

  try {
    const r = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${key}` },
      body: JSON.stringify({
        model: MODEL,
        instructions: SYSTEM,
        input: `${task}\n\nFACTS (JSON):\n${JSON.stringify(body.facts || {})}`,
        max_output_tokens: 1200,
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

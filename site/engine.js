/* Көпір — comparison engine (browser + node).
   The same rules as scripts/build.py, so a methodologist's own program can be compared in the page.
   Python's \b and \w are Unicode-aware; JavaScript's are ASCII-only even with the u flag, so they are
   rewritten to explicit letter classes before compiling. tests/parity.js checks this against build.py. */
(function (root) {
  "use strict";
  const W = "[\\p{L}\\p{N}_]";
  const cache = new Map();

  function toJs(src) {
    return src
      .replace(/\\b/g, `(?:(?<=${W})(?!${W})|(?<!${W})(?=${W}))`)
      .replace(/\\w/g, W)
      .replace(/\\W/g, "[^\\p{L}\\p{N}_]");
  }
  function rx(src) {
    let r = cache.get(src);
    if (!r) { r = new RegExp(toJs(src), "iu"); cache.set(src, r); }
    return r;
  }
  /* a rule is a list of patterns that must ALL match; a rule set matches if ANY rule matches */
  function ruleHit(rules, text) {
    return (rules || []).some((rule) => rule.every((p) => rx(p).test(text)));
  }

  const GAP_FACTOR = { gap: 1.0, partial: 0.6, covered: 0.1 };
  /* share of the employer need that counts as met, per status — used for the coverage score */
  const MET = { covered: 1, partial: 0.5, gap: 0 };

  /* outcomes: [{id, module, text}] — text in Russian or Kazakh; rules carry both languages */
  function coverage(skill, outcomes) {
    const cov = [], rel = [];
    for (const o of outcomes) {
      if (ruleHit((skill.rules || skill).cover, o.text)) cov.push({ module: o.module, outcome: o.id });
      else if (ruleHit((skill.rules || skill).related, o.text)) rel.push({ module: o.module, outcome: o.id });
    }
    const status = cov.length ? "covered" : rel.length ? "partial" : "gap";
    return { status, covered_by: cov, related: rel };
  }

  function evaluate(skills, outcomes, opts = {}) {
    const mw = opts.mentorWeight ?? 0.5;
    const res = skills.map((s) => {
      const c = coverage(s, outcomes);
      const demand = s.n_employers + mw * s.n_reviews;
      return { id: s.id, demand, ...c, priority: Math.round(demand * GAP_FACTOR[c.status] * 100) / 100 };
    });
    const total = res.reduce((a, r) => a + r.demand, 0) || 1;
    const met = res.reduce((a, r) => a + r.demand * MET[r.status], 0);
    return { skills: res, score: Math.round((1000 * met) / total) / 10 };
  }

  const api = { toJs, rx, ruleHit, coverage, evaluate, GAP_FACTOR, MET };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  else root.Engine = api;
})(typeof window !== "undefined" ? window : globalThis);

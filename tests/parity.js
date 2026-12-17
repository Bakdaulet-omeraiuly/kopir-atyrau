// node tests/parity.js — JS engine must agree with build.py on every rule decision.
const { execFileSync } = require("child_process");
const path = require("path");
const root = path.resolve(__dirname, "..");
const Engine = require(path.join(root, "site/engine.js"));
const dump = JSON.parse(execFileSync("python3", ["-I", path.join(root, "tests/parity_dump.py"), root], { maxBuffer: 1 << 28 }).toString());
let bad = 0, total = 0;
for (const c of dump.cases) {
  const py = new Set(c.hits);
  dump.texts.forEach((t, i) => {
    total++;
    const js = Engine.ruleHit(c.rules, t);
    if (js !== py.has(i)) { bad++; if (bad <= 15) console.log("MISMATCH", c.skill, c.kind, JSON.stringify(c.rules), "py=" + py.has(i), "|", t.slice(0, 100)); }
  });
}
console.log(`${dump.cases.length} rule sets x ${dump.texts.length} texts = ${total} decisions, mismatches: ${bad}`);
process.exit(bad ? 1 : 0);

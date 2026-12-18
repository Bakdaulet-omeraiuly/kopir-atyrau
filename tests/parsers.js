// node tests/parsers.js — program parsers in site/workspace.js
const fs = require("fs"), path = require("path");
global.window = {}; global.document = { addEventListener() {} };
require(path.join(__dirname, "../site/workspace.js"));
const { parseRegistryText, parseProgramCSV, parseSurveyCSV } = window.KopirViews._test;
const root = path.join(__dirname, "..");
let fail = 0;
const ok = (c, m) => { if (!c) { fail++; console.log("FAIL", m); } else console.log("ok  ", m); };
const txtPath = path.join(root, "raw/op/ukpk_07140100.txt");
if (fs.existsSync(txtPath)) {
  const t = fs.readFileSync(txtPath, "utf8");
  const p = parseRegistryText(t);
  const n = p.modules.reduce((a, m) => a + m.outcomes.length, 0);
  ok(p.modules.length >= 7, `registry text: ${p.modules.length} modules, ${n} outcomes`);
  const o73 = p.modules.flatMap((m) => m.outcomes).find((o) => /программирование промышленных контроллеров/.test(o.text));
  ok(!!o73, "finds РО 7.3 (PLC programming): " + (o73 && o73.code));
}
const csv = 'module_id,module_name,hours,outcome_id,outcome_text\n"ПМ 3","Ремонт, наладка",288,3.3,"Выявлять и устранять причины неисправности приборов"\nПМ 3,"Ремонт, наладка",288,3.4,Проводить стендовую проверку\nПМ 4,Пуско-наладка,384,4.1,Определять режимы наладки';
const c = parseProgramCSV(csv);
ok(c.modules.length === 2 && c.modules[0].outcomes.length === 2 && c.modules[0].name === "Ремонт, наладка", "CSV with quotes and commas");
let threw = false; try { parseProgramCSV("a,b\n1,2"); } catch (e) { threw = true; } ok(threw, "CSV without required columns is rejected");
window.Kopir = { skills: () => [{ id: "hart_420" }, { id: "sensors" }] };
const sv = parseSurveyCSV('org;skill_id;skill;rating\n"ТОО А";hart_420;HART;5\nТОО А;sensors;Датчики;3\nТОО Б;hart_420;HART;4\nТОО Б;unknown;x;5\nТОО В;sensors;Датчики;9');
ok(sv.length === 2 && sv[0].ratings.hart_420 === 5 && sv[0].ratings.sensors === 3 && !("unknown" in sv[1].ratings), "survey CSV: groups by org, drops unknown skills and out-of-range ratings");
process.exit(fail ? 1 : 0);

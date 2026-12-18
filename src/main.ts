import { readFileSync, writeFileSync } from "node:fs";
import { analyze, DEMO, type Result } from "./core.ts";
import { graficoSvg } from "./grafico.ts";
import { criarServidor, PORTA } from "./servidor.ts";

function printResult(r: Result): void {
  for (const c of r.cards) console.log(c.k + ": " + c.v);
  for (const row of r.rows) console.log("- " + row.label + " | " + row.cells.join(" | "));
  for (const w of r.warnings) console.log("warning: " + w);
}
const args = process.argv.slice(2).filter((x, i, arr) => x !== "--lang" && arr[i - 1] !== "--lang");
const cmd = args[0] || "";
try {
  if (cmd === "--version" || cmd === "version") {
    console.log("ara1777 1.0.0");
  } else if (cmd === "demo") {
    console.log("ARA 1777 — Dragon Boat and Outrigger Planner (demo, fixed offline data)");
    printResult(analyze(DEMO));
  } else if (cmd === "analyze") {
    if (!args[1]) throw new Error("usage: ara1777 analyze <file.json>");
    printResult(analyze(JSON.parse(readFileSync(args[1], "utf-8"))));
  } else if (cmd === "grafico") {
    const out = args[1] || "assets/grafico.svg";
    writeFileSync(out, graficoSvg());
    console.log("wrote " + out);
  } else if (cmd === "serve") {
    criarServidor().listen(PORTA, "127.0.0.1", () =>
      console.log("ARA 1777 Dragon Boat and Outrigger Planner at http://127.0.0.1:" + PORTA));
  } else {
    console.error("usage: ara1777 demo|analyze <file.json>|grafico [path]|serve|--version [--lang en|pt|es]");
    process.exit(2);
  }
} catch (e) {
  console.error(String((e as Error).message || e));
  process.exit(1);
}

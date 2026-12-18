import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { criarServidor } from "../src/servidor.ts";
import { PAGINA_HTML } from "../src/pagina.ts";
import { graficoSvg } from "../src/grafico.ts";
import { readFileSync } from "node:fs";

let server: ReturnType<typeof criarServidor>;
let base = "";
before(async () => {
  server = criarServidor();
  await new Promise<void>((r) => server.listen(0, "127.0.0.1", r));
  const addr = server.address() as { port: number };
  base = "http://127.0.0.1:" + addr.port;
});
after(() => server.close());

test("health", async () => {
  const j = await (await fetch(base + "/api/health")).json();
  assert.deepEqual(j, { ok: true, agente: "ara1777", porta: 17770 });
});
test("demo endpoint", async () => {
  const j = await (await fetch(base + "/api/demo")).json();
  assert.equal(j.rows.length, 4);
});
test("analyze endpoint rejects bad input", async () => {
  const r = await fetch(base + "/api/analyze", { method: "POST", body: "{}" });
  assert.equal(r.status, 400);
});
test("page is trilingual", () => {
  for (const want of ['"en":', '"pt":', '"es":', "localStorage", 'data-lang="en"', 'data-lang="pt"', 'data-lang="es"']) {
    assert.ok(PAGINA_HTML.includes(want), want);
  }
  for (const key of ["title", "slogan", "analyze", "load_demo", "results", "limits", "col0", "col3"]) {
    assert.ok(PAGINA_HTML.split('"' + key + '":').length - 1 >= 3, key);
  }
});
test("readmes trilingual and linked", () => {
  const links: Record<string, string[]> = {
    "README.md": ["README.pt-BR.md", "README.es.md", "assets/demo.gif"],
    "README.pt-BR.md": ["README.md", "README.es.md", "assets/demo.gif"],
    "README.es.md": ["README.md", "README.pt-BR.md", "assets/demo.gif"],
  };
  for (const [f, want] of Object.entries(links)) {
    const txt = readFileSync(new URL("../" + f, import.meta.url), "utf-8");
    for (const link of want) assert.ok(txt.includes(link), f + " " + link);
  }
});
test("grafico deterministic", () => assert.equal(graficoSvg(), graficoSvg()));

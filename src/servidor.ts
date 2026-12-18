import { createServer } from "node:http";
import { analyze, DEMO } from "./core.ts";
import { PAGINA_HTML } from "./pagina.ts";

export const PORTA = 17770;

export function criarServidor() {
  return createServer((req, res) => {
    const url = req.url || "/";
    if (url === "/" ) {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(PAGINA_HTML);
    } else if (url === "/api/health") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ ok: true, agente: "ara1777", porta: PORTA }));
    } else if (url === "/api/demo") {
      res.writeHead(200, { "Content-Type": "application/json" });
      res.end(JSON.stringify(analyze(DEMO)));
    } else if (url === "/api/analyze" && req.method === "POST") {
      let body = "";
      req.on("data", (c) => { body += c; });
      req.on("end", () => {
        try {
          const result = analyze(JSON.parse(body));
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(result));
        } catch (e) {
          res.writeHead(400, { "Content-Type": "application/json" });
          res.end(JSON.stringify({ error: String((e as Error).message || e) }));
        }
      });
    } else {
      res.writeHead(404, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: "not found" }));
    }
  });
}

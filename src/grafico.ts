import { demoSeries } from "./core.ts";

/** Deterministic demo chart SVG (byte-for-byte stable). */
export function graficoSvg(): string {
  const { labels, values } = demoSeries();
  const mx = Math.max(...values);
  const step = Math.floor(560 / values.length);
  let bars = "";
  values.forEach((v, i) => {
    const h = (190 * v) / mx;
    const x = 70 + i * step;
    const w = Math.min(84, step - 18);
    const fill = i % 2 === 0 ? "#f87171" : "#fbbf24";
    bars += `<rect x="${x}" y="${(250 - h).toFixed(1)}" width="${w}" height="${h.toFixed(1)}" rx="8" fill="${fill}"/>`;
    bars += `<text x="${x + w / 2}" y="${Math.round(242 - h)}" text-anchor="middle" font-size="15" fill="#eef4f7">${v}</text>`;
    bars += `<text x="${x + w / 2}" y="274" text-anchor="middle" font-size="13" fill="#b9c6cf">${labels[i]}</text>`;
  });
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 700 300"><rect width="700" height="300" fill="#170505"/>`
    + `<text x="34" y="38" font-family="sans-serif" font-size="19" font-weight="bold" fill="#f4f6f8">Segment time (s)</text>`
    + bars + "</svg>\n";
}

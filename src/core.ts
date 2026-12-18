export interface Segment { label?: string; distance_m: number; rate_spm: number; stroke_m: number }
export interface Input { crew: number; segments: Segment[] }
export interface Card { k: string; v: string }
export interface Row { label: string; cells: string[] }
export interface Result { cards: Card[]; rows: Row[]; warnings: string[] }

/** Crew efficiency factor: bigger crews gain, with diminishing returns. */
export function crewEfficiency(crew: number): number {
  return Math.min(1, 0.85 + crew * 0.0075);
}
/** Planning speed model: rate x stroke length x crew efficiency. */
export function speedMs(rateSpm: number, strokeM: number, crew: number): number {
  return (rateSpm / 60) * strokeM * crewEfficiency(crew);
}
export function fmtClock(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s - m * 60;
  return m + ":" + sec.toFixed(1).padStart(4, "0");
}
export function analyze(input: Input): Result {
  if (!input || !Array.isArray(input.segments) || input.segments.length === 0) {
    throw new Error("segments must not be empty");
  }
  if (!(input.crew >= 1 && input.crew <= 30)) throw new Error("crew must be 1-30");
  let totDist = 0, totTime = 0, totBeats = 0;
  const rows: Row[] = [];
  const warnings: string[] = [];
  const addWarn = (w: string) => { if (!warnings.includes(w)) warnings.push(w); };
  let prevRate = -1;
  input.segments.forEach((seg, i) => {
    if (!(seg.distance_m > 0) || !(seg.rate_spm > 0) || !(seg.stroke_m > 0)) {
      throw new Error("segment " + i + ": distance_m, rate_spm and stroke_m must be positive");
    }
    if (seg.rate_spm > 95) addWarn("rate_high");
    if (prevRate >= 0 && prevRate - seg.rate_spm > 15) addWarn("rate_drop");
    prevRate = seg.rate_spm;
    const speed = speedMs(seg.rate_spm, seg.stroke_m, input.crew);
    const time = seg.distance_m / speed;
    const beats = (seg.rate_spm / 60) * time;
    totDist += seg.distance_m; totTime += time; totBeats += beats;
    rows.push({ label: seg.label || "Segment " + (i + 1),
      cells: [fmtClock(time), speed.toFixed(2) + " m/s", String(Math.round(beats))] });
  });
  return {
    cards: [
      { k: "total_distance", v: totDist.toFixed(0) + " m" },
      { k: "total_time", v: fmtClock(totTime) },
      { k: "avg_speed", v: (totDist / totTime).toFixed(2) + " m/s" },
      { k: "total_beats", v: String(Math.round(totBeats)) },
    ],
    rows, warnings,
  };
}
export const DEMO: Input = {
  crew: 20,
  segments: [
    { label: "Start", distance_m: 100, rate_spm: 86, stroke_m: 1.8 },
    { label: "Settle", distance_m: 200, rate_spm: 74, stroke_m: 2.0 },
    { label: "Push", distance_m: 150, rate_spm: 78, stroke_m: 2.0 },
    { label: "Finish", distance_m: 50, rate_spm: 88, stroke_m: 1.85 },
  ],
};
export function demoSeries(): { labels: string[]; values: number[] } {
  const labels: string[] = [], values: number[] = [];
  for (const seg of DEMO.segments) {
    labels.push(seg.label || "");
    values.push(Math.round((seg.distance_m / speedMs(seg.rate_spm, seg.stroke_m, DEMO.crew)) * 10) / 10);
  }
  return { labels, values };
}

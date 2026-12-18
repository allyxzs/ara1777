import { test } from "node:test";
import assert from "node:assert/strict";
import { analyze, crewEfficiency, speedMs, fmtClock, DEMO } from "../src/core.ts";

test("crew efficiency caps at 1", () => {
  assert.equal(crewEfficiency(20), 1);
  assert.ok(Math.abs(crewEfficiency(10) - 0.925) < 1e-9);
});
test("speed model", () => {
  assert.ok(Math.abs(speedMs(60, 2, 20) - 2) < 1e-9);
});
test("clock format", () => assert.equal(fmtClock(125.5), "2:05.5"));
test("demo analyze", () => {
  const r = analyze(DEMO);
  assert.equal(r.rows.length, 4);
  assert.equal(r.cards[0].v, "500 m");
  assert.equal(r.warnings.length, 0);
});
test("warnings", () => {
  const r = analyze({ crew: 20, segments: [
    { label: "A", distance_m: 50, rate_spm: 98, stroke_m: 1.8 },
    { label: "B", distance_m: 50, rate_spm: 70, stroke_m: 2 }] });
  assert.ok(r.warnings.includes("rate_high"));
  assert.ok(r.warnings.includes("rate_drop"));
});
test("validation", () => {
  assert.throws(() => analyze({ crew: 20, segments: [] }));
  assert.throws(() => analyze({ crew: 0, segments: DEMO.segments }));
});

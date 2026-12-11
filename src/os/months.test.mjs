// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { monthLabel, span, thisMonth } from "./months.ts";

test("span counts both end months, like LinkedIn", () => {
  assert.equal(span("2025-09", "2026-05"), "9 mos");
  assert.equal(span("2025-11", "2026-12"), "1 yr 2 mos");
  assert.equal(span("2026-07", "2026-07"), "1 mo");
  assert.equal(span("2025-01", "2026-12"), "2 yrs");
});

test("month labels and the current month", () => {
  assert.equal(monthLabel("2026-09"), "Sep 2026");
  assert.equal(monthLabel("2025-12"), "Dec 2025");
  assert.equal(thisMonth(new Date(2026, 0, 15)), "2026-01");
});

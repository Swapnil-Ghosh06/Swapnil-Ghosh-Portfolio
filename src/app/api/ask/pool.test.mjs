import assert from "node:assert/strict";
import test from "node:test";
import { createPool, quotaWait } from "./pool.ts";

test("pool prefers fast idle keys, rests failing ones and drops rejected ones", () => {
  let t = 0;
  const pool = createPool(() => t);
  const keys = ["a", "b", "c"];

  // a answers fast, b slow: a wins next time.
  pool.pick(keys, new Set(["b", "c"]));
  pool.ok("a", 500);
  pool.pick(keys, new Set(["a", "c"]));
  pool.ok("b", 9000);
  assert.equal(pool.pick(keys, new Set()), "a");

  // While a is busy, a hedge goes to another key.
  assert.notEqual(pool.pick(keys, new Set()), "a");

  // A throttled key rests 15 s, then comes back.
  pool.fail("c", 429);
  t = 1000;
  assert.equal(pool.pick(["c"], new Set()), undefined);
  t = 16_000;
  assert.equal(pool.pick(["c"], new Set()), "c");

  // Rejected keys never come back; a 400 doesn't punish the key.
  pool.fail("c", 401);
  t = 10_000_000;
  assert.equal(pool.pick(["c"], new Set()), undefined);
  pool.pick(["b"], new Set());
  pool.fail("b", 400);
  assert.equal(pool.pick(["b"], new Set()), "b");
});

test("a key out of its daily quota rests until the reset, not a few minutes", () => {
  const day = { error: { details: [{ violations: [{ quotaId: "GenerateRequestsPerDayPerProjectPerModel-FreeTier" }] }, { retryDelay: "7355s" }] } };
  // 11:00 UTC on 11 Dec = 03:00 PST: 21 hours to midnight Pacific.
  assert.equal(quotaWait(day, Date.UTC(2026, 11, 11, 11, 0, 0)), 21 * 3600_000);
  assert.equal(quotaWait({ error: { details: [{ retryDelay: "12s" }] } }), 12_000);
  assert.equal(quotaWait(null), 0);
  let t = 0;
  const pool = createPool(() => t);
  pool.pick(["k"], new Set());
  pool.fail("k", 429, 3 * 3600_000);
  t = 2 * 3600_000;
  assert.equal(pool.pick(["k"], new Set()), undefined);
  t = 3 * 3600_000 + 1;
  assert.equal(pool.pick(["k"], new Set()), "k");
});

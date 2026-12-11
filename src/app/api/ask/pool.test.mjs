import assert from "node:assert/strict";
import test from "node:test";
import { createPool } from "./pool.ts";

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

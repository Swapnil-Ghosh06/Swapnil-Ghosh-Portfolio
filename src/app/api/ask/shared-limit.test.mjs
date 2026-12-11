import assert from "node:assert/strict";
import test from "node:test";
import { createSharedLimiter, redisConfig } from "./shared-limit.ts";

const env = { UPSTASH_REDIS_REST_URL: "https://x.upstash.io", UPSTASH_REDIS_REST_TOKEN: "t" };

test("uses Redis when configured, and never sends the raw IP", async () => {
  let sent;
  const fake = async (_u, init) => ((sent = init.body), new Response(JSON.stringify({ result: 42 })));
  const check = createSharedLimiter("ask", { perMinute: 1, perDay: 5, globalPerDay: 9 }, env, fake);
  assert.equal(await check("203.0.113.7"), 42);
  assert.ok(!sent.includes("203.0.113.7"));
  assert.ok(sent.startsWith('["EVAL"'));
});

test("falls back to in-memory limits when Redis fails or is unset", async () => {
  const broken = async () => new Response(JSON.stringify({ error: "WRONGPASS" }), { status: 401 });
  for (const check of [
    createSharedLimiter("a", { perMinute: 1, perDay: 5, globalPerDay: 9 }, env, broken),
    createSharedLimiter("b", { perMinute: 1, perDay: 5, globalPerDay: 9 }, {}),
  ]) {
    assert.equal(await check("1.1.1.1"), 0);
    assert.ok((await check("1.1.1.1")) > 0);
  }
  assert.equal(redisConfig({ UPSTASH_REDIS_REST_URL: "http://plain", UPSTASH_REDIS_REST_TOKEN: "t" }), null);
});

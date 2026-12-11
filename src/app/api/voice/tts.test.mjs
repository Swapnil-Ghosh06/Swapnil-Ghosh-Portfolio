import assert from "node:assert/strict";
import test from "node:test";
import { sign, spoken, verify, voiceId } from "./tts.ts";

test("voice speaks only answers the ask route signed", () => {
  const sig = sign("Hey! I'm Bip.", "secret");
  assert.ok(verify("Hey! I'm Bip.", sig, "secret"));
  assert.ok(!verify("Hey! I'm Bip!", sig, "secret"), "changed text");
  assert.ok(!verify("Hey! I'm Bip.", sig, "other"), "other secret");
  assert.ok(!verify("Hey! I'm Bip.", "", "secret"), "no signature");
  assert.ok(!verify("Hey! I'm Bip.", sig, ""), "no keys: voice off");
  assert.equal(sign("x", ""), "");
});

test("long answers are cut at a sentence for speaking; ids follow the spoken text", () => {
  const long = "This is one sentence about his work. ".repeat(40);
  const s = spoken(long);
  assert.ok(s.length <= 700 && s.endsWith("."));
  assert.equal(spoken("  short   one "), "short one");
  assert.equal(voiceId("a  b"), voiceId("a b"));
  assert.match(voiceId("a"), /^[0-9a-f]{16}$/);
});


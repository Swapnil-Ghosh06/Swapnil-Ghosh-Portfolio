import assert from "node:assert/strict";
import test from "node:test";
import { answerSoFar, sseEvents } from "./stream.ts";

test("answerSoFar reads the answer out of partial JSON", () => {
  assert.equal(answerSoFar(""), "");
  assert.equal(answerSoFar('{"ans'), "");
  assert.equal(answerSoFar('{"answer": "Hel'), "Hel");
  assert.equal(answerSoFar('{"answer":"He said \\"hi\\"\\n'), 'He said "hi"\n');
  assert.equal(answerSoFar('{"answer":"half \\'), "half "); // escape not complete yet
  assert.equal(answerSoFar('{"answer":"caf\\u00e9 \\u00'), "café ");
  assert.equal(answerSoFar('{"answer":"done","actions":[]}'), "done");
});

test("sseEvents splits complete events and keeps the rest", () => {
  const { events, rest } = sseEvents('data: {"a":1}\r\n\r\ndata: {"b":2}\n\ndata: {"c"');
  assert.deepEqual(events, ['{"a":1}', '{"b":2}']);
  assert.equal(rest, 'data: {"c"');
});

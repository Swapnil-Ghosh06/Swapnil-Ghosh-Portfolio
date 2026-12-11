// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { closest, mentioned } from "./match.ts";

const P = [["CrowdShield", "Crowdshield"], ["Zigard"], ["PRISM", "Prism"], ["Ghost Employee", "Ghost-employee"]];

test("mentioned finds projects despite typos and spacing", () => {
  assert.deepEqual(mentioned("tell me about crowdsheild", P), [0]);
  assert.deepEqual(mentioned("how does zigrad work", P), [1]);
  assert.deepEqual(mentioned("what is crowd shield", P), [0]);
  assert.deepEqual(mentioned("the ghost employee thing?", P), [3]);
  assert.deepEqual(mentioned("is he in prison", P), []);
  assert.deepEqual(mentioned("where does he study", P), []);
});

const ASKS = [
  ["who are you", "what are you", "what is bip"],
  ["who is swapnil", "who is he", "tell me about him"],
  ["where does he study", "which college", "what is his gpa"],
  ["is he open to internships", "is he looking for an internship"],
  ["what is his best project", "his favourite project"],
];

test("closest answers paraphrases and typos without the model", () => {
  for (const [q, i] of [["What are you?", 0], ["who's swapnil", 1], ["Where does Swapnil study?", 2], ["which colege", 2], ["is he open to internship", 3], ["his favorite project?", 4]]) {
    const m = closest(q, ASKS);
    assert.equal(m.i, i, q);
    assert.ok(m.exact, q);
  }
});

test("closest leaves new or nuanced questions to the model", () => {
  assert.equal(closest("what is he", ASKS).exact, false); // not "what are you"
  assert.equal(closest("what is his best project and why", ASKS).exact, false);
  assert.equal(closest("why does he study ai", ASKS).exact, false);
  assert.equal(closest("does he like cricket", ASKS).exact, false);
  assert.equal(closest("", ASKS).i, -1);
});

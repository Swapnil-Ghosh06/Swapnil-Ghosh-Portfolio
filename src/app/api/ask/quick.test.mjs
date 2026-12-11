// Run: npm test
import { test } from "node:test";
import assert from "node:assert/strict";
import { quick } from "./quick.ts";

const d = {
  email: "a@b.c",
  gpa: "9.6/10",
  cases: [{ slug: "zigard", shortTitle: "Zigard", summary: "Catches cloned voices." }],
  skills: [["Languages", "Python, TypeScript, JavaScript"], ["AI / ML", "PyTorch, OpenCV"], ["Frontend", "React, Next.js"], ["Backend", "FastAPI, Node.js"]],
  recognitions: [{ event: "TechNova 2026 · Unstop", result: "3rd place, Finals", project: "CrowdShield" }],
  roles: ["President at GDG"],
  firstSong: "Teenage Vertigo",
};

test("quick answers the common questions with the right action", () => {
  assert.match(quick("Where does Swapnil study?", d).answer, /Jain University/);
  assert.deepEqual(quick("how do I contact him", d).actions, [{ type: "copy_email", target: "" }]);
  assert.deepEqual(quick("tell me about zigard", d).actions, [{ type: "go", target: "/work/zigard" }]);
  assert.match(quick("what roles does he hold?", d).answer, /President at GDG/);
  assert.match(quick("hey", d).answer, /Bip/);
});

test("quick leaves nuanced or long questions to the model", () => {
  assert.equal(quick("what is the capital of france", d), null);
  assert.equal(quick("hey can you explain in detail how his crowd model handles occlusion between people in dense frames", d), null);
});

test("quick hands opinion questions to the model", () => {
  assert.equal(quick("what is his favourite project and why", d), null);
});

test("knows: a bracketed detail stays part of its skill", async () => {
  const { knows } = await import("./quick.ts");
  const skills = [["AI / ML", "PyTorch, LLM integration (Gemini, Groq), RAG"]];
  assert.match(knows("does he know llm integration", skills), /LLM integration is on his AI \/ ML list/);
  assert.match(knows("does he know rag", skills), /RAG is on/);
  assert.equal(knows("does he know groq", skills), null);
});

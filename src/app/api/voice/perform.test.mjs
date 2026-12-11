import assert from "node:assert/strict";
import test from "node:test";
import { faithful } from "./perform.ts";

const line = "Highlights: 3rd place at TechNova 2026 with CrowdShield, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com.";

test("a lively rewrite that keeps every fact passes", () => {
  assert.ok(faithful(line, "Ooh, highlights! 3rd place at TechNova 2026 with CrowdShield... and he leads GDG on Campus! Email swaapnil.ghosh@gmail.com."));
});

test("dropped or changed facts, directions and emojis fail", () => {
  assert.ok(!faithful(line, "Ooh! 2nd place at TechNova 2026 with CrowdShield, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com."), "number changed");
  assert.ok(!faithful(line, "Ooh! 3rd place at TechNova 2026, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com."), "name dropped");
  assert.ok(!faithful(line, "[excited] 3rd place at TechNova 2026 with CrowdShield, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com."), "tag");
  assert.ok(!faithful(line, "(giggles) 3rd place at TechNova 2026 with CrowdShield, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com."), "direction");
  assert.ok(!faithful(line, "3rd place at TechNova 2026 with CrowdShield 🎉, and he leads GDG on Campus. Email swaapnil.ghosh@gmail.com."), "emoji");
  assert.ok(!faithful(line, ""), "empty");
});

test("rejects a rewrite that calls the visitor Swapnil", () => {
  assert.equal(faithful("Lights on! Fresh graph paper.", "Ooh, lights on! Fresh graph paper for you, Swapnil!"), false);
});

test("Bip's own offers can't be handed to Swapnil", async () => {
  const { faithful } = await import("./perform.ts");
  const line = "Zigard: Cloned-voice detector. Ask me how it works and I'll dig into its notes.";
  assert.equal(faithful(line, "Ooh! Zigard: a cloned-voice detector! Ask me how it works and I'll dig into its notes!"), true);
  assert.equal(faithful(line, "Ooh! Zigard: a cloned-voice detector! Ask him how it works and he'll dig into his notes!"), false);
  const go = "PRISM: Multi-agent engine. Taking you to the full story.";
  assert.equal(faithful(go, "Wow! PRISM: a multi-agent engine! He is taking you to the full story."), false);
  assert.equal(faithful(go, "Wow! PRISM: a multi-agent engine! Taking you to the full story!"), true);
});

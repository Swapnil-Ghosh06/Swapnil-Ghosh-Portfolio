// Run: node --test src/data/github.test.mjs
import { test } from "node:test";
import assert from "node:assert/strict";
import { parseContributions } from "./github.ts";

test("pairs each tooltip with its cell's date, in any attribute order", () => {
  const html = `
    <td data-date="2026-01-05" id="c-0-0" data-level="0"></td>
    <td id="c-0-1" tabindex="0" data-date="2026-01-06" data-level="4"></td>
    <td data-date="2026-01-07" id="c-0-2"></td>
    <tool-tip for="c-0-0" class="sr-only">No contributions on January 5th.</tool-tip>
    <tool-tip id="t1" for="c-0-1">1,204 contributions on January 6th.</tool-tip>
    <tool-tip for="c-0-2">1 contribution on January 7th.</tool-tip>
    <tool-tip for="not-a-cell">9 contributions</tool-tip>`;
  assert.deepEqual(parseContributions(html), [
    { date: "2026-01-05", count: 0 },
    { date: "2026-01-06", count: 1204 },
    { date: "2026-01-07", count: 1 },
  ]);
});

test("unrecognised markup gives an empty list, not a throw", () => {
  assert.deepEqual(parseContributions("<html>rate limited</html>"), []);
});

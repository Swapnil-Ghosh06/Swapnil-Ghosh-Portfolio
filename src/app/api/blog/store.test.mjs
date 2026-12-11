import assert from "node:assert/strict";
import test from "node:test";
import { cleanBlog, slugify } from "./clean.ts";

test("blog form keeps paragraphs, strips markup in titles, caps tags", () => {
  const p = cleanBlog({ title: "<script>x</script>Hi", body: "One\n\nTwo\r\n\r\n## Head", tags: "a, b, c, d, e, f" });
  assert.equal(typeof p, "object");
  assert.ok(!/[<>]/.test(p.title));
  assert.deepEqual(p.body, ["One", "Two", "## Head"]);
  assert.equal(p.tags.length, 5);
  assert.equal(p.summary, "One");
  assert.equal(cleanBlog({ title: "x", body: "  " }), "Write something in the post.");
});

test("slugs are url-safe", () => {
  assert.equal(slugify("Héllo, World! ../etc", "ab12cd"), "hello-world-etc-ab12cd");
  assert.equal(slugify("!!!", "ab12cd"), "post-ab12cd");
});

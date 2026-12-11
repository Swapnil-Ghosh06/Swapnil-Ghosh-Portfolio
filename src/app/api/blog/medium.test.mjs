import assert from "node:assert/strict";
import test from "node:test";
import { parseMedium } from "./medium.ts";

const feed = `<rss><channel><item><title><![CDATA[Building <b>Zigard</b> &amp; more]]></title>
<link>https://medium.com/@swap/building-zigard-123?source=rss</link><pubDate>Fri, 04 Dec 2026 10:00:00 GMT</pubDate>
<content:encoded><![CDATA[<p>Hello <script>alert(1)</script> world &lt;img src=x onerror=alert(1)&gt;</p>]]></content:encoded></item>
<item><title>Evil</title><link>javascript:alert(1)</link></item>
<item><title>Other site</title><link>https://evil.com/x</link></item></channel></rss>`;

test("keeps plain text and Medium links only", () => {
  const items = parseMedium(feed);
  assert.equal(items.length, 1);
  assert.equal(items[0].title, "Building Zigard & more");
  assert.equal(items[0].url, "https://medium.com/@swap/building-zigard-123");
  assert.equal(items[0].on, "2026-12-04");
  assert.ok(!/[<>]/.test(items[0].summary), items[0].summary);
});

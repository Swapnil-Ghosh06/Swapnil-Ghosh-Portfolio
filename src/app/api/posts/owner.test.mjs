import assert from "node:assert/strict";
import test from "node:test";
import { cleanLink, cleanPost, imageType, isOwner, passwordOk, readCookie, token, validToken } from "./owner.ts";

const S = "correct-horse-battery-staple";

test("token works until it expires and only with its secret", () => {
  const t = token(S, 2000);
  assert.equal(validToken(S, t, 1000), true);
  assert.equal(validToken(S, t, 2001), false);
  assert.equal(validToken("another-long-secret-value", t, 1000), false);
  assert.equal(validToken(S, "9999999999.deadbeef", 1000), false);
  assert.equal(validToken(S, undefined), false);
});

test("isOwner reads the cookie and needs a set secret", () => {
  const t = token(`:${S}`, Math.floor(Date.now() / 1000) + 60); // no OWNER_COOKIE_KEY: signed with ":" + the (long) password
  assert.equal(isOwner(`a=1; sg_owner=${t}`, { OWNER_SECRET: S }), true);
  assert.equal(isOwner(`sg_owner=${t}`, {}), false);
  assert.equal(isOwner(null, { OWNER_SECRET: S }), false);
  assert.equal(readCookie("x=1; sg_owner=a.b"), "a.b");
});

test("password check", () => {
  assert.equal(passwordOk(S, S), true);
  assert.equal(passwordOk(S, "nope"), false);
  assert.equal(passwordOk(S, 42), false);
});

test("links only to LinkedIn and GitHub over https", () => {
  assert.equal(cleanLink("https://www.linkedin.com/feed/update/urn:li:activity:1/", ["linkedin.com"]), "https://www.linkedin.com/feed/update/urn:li:activity:1/");
  assert.equal(cleanLink("http://linkedin.com/x", ["linkedin.com"]), null);
  assert.equal(cleanLink("https://linkedin.com.evil.io/x", ["linkedin.com"]), null);
  assert.equal(cleanLink("javascript:alert(1)", ["linkedin.com"]), null);
  assert.equal(cleanLink("", ["github.com"]), "");
});

test("cleanPost strips markup and caps lengths", () => {
  const p = cleanPost({ title: "<b>Won</b> X", what: "a".repeat(400), url: "", github: "https://github.com/a/b" });
  assert.equal(typeof p, "object");
  assert.equal(p.title, " b Won /b  X".replace(/\s+/g, " ").trim());
  assert.equal(p.what.length, 320);
  assert.equal(p.github, "https://github.com/a/b");
  assert.equal(cleanPost({ title: "" }), "Give the post a title.");
  assert.equal(typeof cleanPost({ title: "x", url: "https://evil.com" }), "string");
});

test("image type by magic bytes", () => {
  assert.equal(imageType(new Uint8Array([0xff, 0xd8, 0xff, 0xe0])), "image/jpeg");
  assert.equal(imageType(new TextEncoder().encode("<svg onload=alert(1)>")), null);
});

test("a short password only works together with the long cookie key, which also signs the cookie", async () => {
  const { ownerKeys } = await import("./owner.ts");
  const key = "k".repeat(40);
  assert.equal(ownerKeys({ OWNER_SECRET: "short9chr" }), null);
  assert.equal(ownerKeys({ OWNER_SECRET: "short9chr", OWNER_COOKIE_KEY: key }).password, "short9chr");
  assert.equal(ownerKeys({ OWNER_SECRET: "1234567", OWNER_COOKIE_KEY: key }), null);
  const k = ownerKeys({ OWNER_SECRET: "short9chr", OWNER_COOKIE_KEY: key });
  // a cookie signed with the password alone is rejected
  assert.equal(validToken(k.signing, token("short9chr", 9_999_999_999)), false);
  assert.equal(validToken(k.signing, token(k.signing, 9_999_999_999)), true);
});

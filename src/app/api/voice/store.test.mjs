import assert from "node:assert/strict";
import test from "node:test";
import { cldSign, clipUrl, cloud } from "./store.ts";

test("Cloudinary signature matches the example in their docs", () => {
  const sig = cldSign({ timestamp: "1315060510", public_id: "sample_image", eager: "w_400,h_300,c_pad|w_260,h_200,c_crop" }, "abcd");
  assert.equal(sig, "bfd09f95f331f558cbd1320e67aa8d488770583e");
  assert.equal(cldSign({ timestamp: "1315060510" }, "abcd"), "a21ad0f63beb4de2e5575204b79ab90bffb02c10");
});

test("CLOUDINARY_URL parsing and clip links", () => {
  const c = cloud({ CLOUDINARY_URL: " cloudinary://123:s3cr-et@my-cloud " });
  assert.deepEqual(c, { key: "123", secret: "s3cr-et", name: "my-cloud" });
  assert.equal(clipUrl(c, "abc"), "https://res.cloudinary.com/my-cloud/video/upload/br_32k/bip/abc.mp3");
  assert.equal(cloud({}), null);
  assert.equal(cloud({ CLOUDINARY_URL: "cloudinary://1:PASTE_SECRET_HERE@x" }), null);
  assert.equal(cloud({ CLOUDINARY_URL: "cloudinary://<your_api_key>:<your_api_secret>@x" }), null);
  assert.equal(cloud({ CLOUDINARY_URL: "https://nope" }), null);
});

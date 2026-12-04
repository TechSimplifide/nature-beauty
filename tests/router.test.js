import test from "node:test";
import assert from "node:assert/strict";
import { normalizePath, resolveRoute } from "../src/router.js";

test("root path resolves to home", () => {
  assert.equal(resolveRoute("/"), "home");
});

test("known paths resolve to their views", () => {
  assert.equal(resolveRoute("/gallery"), "gallery");
  assert.equal(resolveRoute("/about"), "about");
  assert.equal(resolveRoute("/contact"), "contact");
});

test("trailing slashes are normalized", () => {
  assert.equal(normalizePath("/gallery/"), "/gallery");
  assert.equal(resolveRoute("/about/"), "about");
});

test("unknown paths resolve to not-found", () => {
  assert.equal(resolveRoute("/missing-page"), "not-found");
});

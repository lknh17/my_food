import assert from "node:assert/strict";
import test from "node:test";
import { publicPath } from "../src/lib/publicPath.ts";

// Node has no Vite import.meta.env; these cases exercise the root-base fallback.
// Inputs are synthetic strings: no browser, storage, network or generated files.
test("empty paths remain empty", () => {
  assert.equal(publicPath(""), "");
});

test("relative and slash-prefixed assets resolve from the root", () => {
  for (const path of ["data/synthetic.json", "/data/synthetic.json", "///data/synthetic.json"]) {
    assert.equal(publicPath(path), "/data/synthetic.json");
  }
  assert.equal(publicPath("/"), "/");
});

test("absolute HTTP and data URLs remain unchanged", () => {
  for (const path of [
    "https://example.invalid/synthetic.png",
    "http://example.invalid/synthetic.png",
    "HTTPS://example.invalid/synthetic.png",
    "data:image/png;base64,c3ludGhldGlj",
  ]) {
    assert.equal(publicPath(path), path);
  }
});

test("asset query strings and fragments survive normalization", () => {
  assert.equal(publicPath("/data/synthetic.json?v=1#demo"), "/data/synthetic.json?v=1#demo");
});

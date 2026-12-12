import test from "node:test";
import assert from "node:assert/strict";
import { matches, navigate, progress } from "../src/logic.ts";
test("whole filters", () => {
  assert(matches("Software Featured", "Featured"));
  assert(!matches("Software", "Soft"));
  assert(matches("", "All"));
});
test("weighted progress", () => {
  assert.deepEqual(progress([]), { total: 0, remaining: 0, percent: 0 });
  assert.deepEqual(
    progress([
      { hours: 8, weight: 0.5 },
      { hours: 4, weight: 1 },
      { hours: 8, weight: 0 },
    ]),
    { total: 20, remaining: 12, percent: 40 },
  );
});
test("internal routes", () => {
  assert.equal(navigate("open /about/"), "/about/");
  for (const cmd of [
    "cd //example.com",
    "open constructor",
    "cd ../",
    "open javascript:alert(1)",
  ])
    assert.equal(navigate(cmd), null);
});

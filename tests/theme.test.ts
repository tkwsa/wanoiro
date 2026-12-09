import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { WANOIRO_THEMES } from "../src/index.ts";

// Missing tokens and unknown color ids are rejected at compile time by `satisfies WanoiroTheme[]`.
describe("WANOIRO_THEMES", () => {
  test("theme が重複していない", () => {
    const ids = WANOIRO_THEMES.map((t) => t.id);
    assert.equal(new Set(ids).size, ids.length);
  });
});

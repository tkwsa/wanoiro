import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { WANOIRO_COLORS, WANOIRO_PALETTES } from "../src/index.ts";

describe("WANOIRO_PALETTES", () => {
  test("palette が重複していない", () => {
    const ids = WANOIRO_PALETTES.map((p) => p.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  const paletteIds = new Set(WANOIRO_COLORS.map((color) => color.palette));
  for (const palette of WANOIRO_PALETTES) {
    test(`${palette.id} に color が1つ以上ある`, () => {
      assert.ok(paletteIds.has(palette.id));
    });
  }
});

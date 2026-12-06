import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { WANOIRO_COLORS, WANOIRO_PALETTES } from "../src/index.ts";

describe("WANOIRO_PALETTES", () => {
  const paletteIds = new Set(WANOIRO_COLORS.map((color) => color.palette));
  for (const palette of WANOIRO_PALETTES) {
    test(`${palette.id} に color が1つ以上ある`, () => {
      assert.ok(paletteIds.has(palette.id));
    });
  }
});

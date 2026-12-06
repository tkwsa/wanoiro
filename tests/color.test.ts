import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { WANOIRO_COLORS, WANOIRO_PALETTES } from "../src/index.ts";

describe("WANOIRO_COLORS", () => {
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の hex が正しい`, () => {
      assert.match(color.hex, /^#[0-9a-f]{6}$/);
    });
  }

  test("color が重複していない", () => {
    const ids = WANOIRO_COLORS.map((c) => c.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の id が英小文字だけ`, () => {
      assert.match(color.id, /^[a-z]+$/);
    });
  }

  const paletteMap = new Set(WANOIRO_PALETTES.map((p) => p.id));
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} が実在する palette を指してる`, () => {
      assert.ok(paletteMap.has(color.palette));
    });
  }
});

import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { toCss } from "../scripts/generators/css.ts";
import { toJson } from "../scripts/generators/json.ts";
import { toScss } from "../scripts/generators/scss.ts";
import { WANOIRO_COLORS } from "../src/index.ts";

describe("toCss", () => {
  const css = toCss(WANOIRO_COLORS);
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の変数が入っている`, () => {
      assert.ok(css.includes(`  --wanoiro-${color.id}: ${color.hex};`));
    });
  }
});

describe("toScss", () => {
  const scss = toScss(WANOIRO_COLORS);
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の変数と map のエントリが入っている`, () => {
      assert.ok(scss.includes(`$wanoiro-${color.id}: ${color.hex};`));
      assert.ok(scss.includes(`  "${color.id}": $wanoiro-${color.id},`));
    });
  }
});

describe("toJson", () => {
  test("色データと同じ中身になる", () => {
    assert.deepEqual(JSON.parse(toJson(WANOIRO_COLORS)), WANOIRO_COLORS);
  });
});

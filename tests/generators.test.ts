import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { toCss } from "../scripts/generators/css.ts";
import { toJson, toThemesJson } from "../scripts/generators/json.ts";
import { toScss } from "../scripts/generators/scss.ts";
import { toKebab } from "../scripts/generators/token.ts";
import { WANOIRO_COLORS, WANOIRO_THEMES } from "../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../src/theme-token.ts";

describe("toKebab", () => {
  test("camelCase のトークンを kebab-case にする", () => {
    assert.equal(toKebab("onAccent"), "on-accent");
    assert.equal(toKebab("background"), "background");
  });

  test("トークンの変数名が色の変数名とかぶらない", () => {
    const colorIds = new Set<string>(WANOIRO_COLORS.map((c) => c.id));
    for (const token of WANOIRO_THEME_TOKENS) {
      assert.ok(!colorIds.has(toKebab(token)), token);
    }
  });
});

describe("toCss", () => {
  const css = toCss(WANOIRO_COLORS, WANOIRO_THEMES);
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の変数が入っている`, () => {
      assert.ok(css.includes(`  --wanoiro-${color.id}: ${color.hex};`));
    });
  }

  for (const theme of WANOIRO_THEMES) {
    test(`${theme.id} のテーマが全トークンを色の変数で持っている`, () => {
      const block = css.split(`[data-wanoiro-theme="${theme.id}"] {\n`)[1]?.split("\n}")[0];
      assert.ok(block, theme.id);
      assert.ok(block.includes(`  color-scheme: ${theme.appearance};`));
      for (const token of WANOIRO_THEME_TOKENS) {
        assert.ok(
          block.includes(`  --wanoiro-${toKebab(token)}: var(--wanoiro-${theme.colors[token]});`),
          token,
        );
      }
    });
  }
});

describe("toScss", () => {
  const scss = toScss(WANOIRO_COLORS, WANOIRO_THEMES);
  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の変数と map のエントリが入っている`, () => {
      assert.ok(scss.includes(`$wanoiro-${color.id}: ${color.hex};`));
      assert.ok(scss.includes(`  "${color.id}": $wanoiro-${color.id},`));
    });
  }

  for (const theme of WANOIRO_THEMES) {
    test(`${theme.id} のテーマの map と $wanoiro-themes のエントリが入っている`, () => {
      const block = scss.split(`$wanoiro-theme-${theme.id}: (\n`)[1]?.split("\n);")[0];
      assert.ok(block, theme.id);
      for (const token of WANOIRO_THEME_TOKENS) {
        assert.ok(block.includes(`  "${toKebab(token)}": $wanoiro-${theme.colors[token]},`), token);
      }
      assert.ok(scss.includes(`  "${theme.id}": $wanoiro-theme-${theme.id},`));
    });
  }
});

describe("toJson", () => {
  test("色データと同じ中身になる", () => {
    assert.deepEqual(JSON.parse(toJson(WANOIRO_COLORS)), WANOIRO_COLORS);
  });
});

describe("toThemesJson", () => {
  test("テーマデータと同じ中身になる", () => {
    assert.deepEqual(JSON.parse(toThemesJson(WANOIRO_THEMES)), WANOIRO_THEMES);
  });
});

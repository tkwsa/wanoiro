import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { WANOIRO_COLORS, WANOIRO_THEMES } from "../src/index.ts";
import { WANOIRO_THEME_TOKENS } from "../src/theme-token.ts";

// `satisfies WanoiroTheme[]` also rejects these at typecheck and build time, but `node --test` strips
// types, so the tests check them again at runtime.
describe("WANOIRO_THEMES", () => {
  test("theme が重複していない", () => {
    const ids = WANOIRO_THEMES.map((t) => t.id);
    assert.equal(new Set(ids).size, ids.length);
  });

  const colorIds = new Set<string>(WANOIRO_COLORS.map((c) => c.id));
  const tokens = [...WANOIRO_THEME_TOKENS].sort();
  for (const theme of WANOIRO_THEMES) {
    test(`${theme.id} の id が英小文字だけ（CSS のセレクタと Sass の変数名に埋め込むため）`, () => {
      assert.match(theme.id, /^[a-z]+$/);
    });

    test(`${theme.id} が全トークンに実在する color を割り当ててる`, () => {
      assert.deepEqual(Object.keys(theme.colors).sort(), tokens);
      for (const id of Object.values(theme.colors)) {
        assert.ok(colorIds.has(id), id);
      }
    });
  }
});

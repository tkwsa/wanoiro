import assert from "node:assert/strict";
import { describe, test } from "node:test";
import { toCss } from "../scripts/generators/css.ts";
import { toJson, toThemesJson } from "../scripts/generators/json.ts";
import { toNeovim } from "../scripts/generators/neovim.ts";
import { mix } from "../scripts/generators/neovim-highlight.ts";
import { toScss } from "../scripts/generators/scss.ts";
import { toStarship } from "../scripts/generators/starship.ts";
import { toTailwind } from "../scripts/generators/tailwind.ts";
import { toTmux, toTmuxOption } from "../scripts/generators/tmux.ts";
import { toKebab, toSnake } from "../scripts/generators/token.ts";
import { toWezterm } from "../scripts/generators/wezterm.ts";
import { WANOIRO_COLORS, WANOIRO_HEX, WANOIRO_THEMES } from "../src/index.ts";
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

describe("toTailwind", () => {
  const tailwind = toTailwind(WANOIRO_COLORS);
  test("素の CSS を読み込む", () => {
    assert.ok(tailwind.startsWith('@import "./wanoiro.css";\n'));
  });

  for (const color of WANOIRO_COLORS) {
    test(`${color.id} の色ユーティリティが色の変数を指す`, () => {
      assert.ok(tailwind.includes(`  --color-${color.id}: var(--wanoiro-${color.id});`));
    });
  }

  for (const token of WANOIRO_THEME_TOKENS) {
    test(`${token} の色ユーティリティがトークンの変数を指す`, () => {
      const name = toKebab(token);
      assert.ok(tailwind.includes(`  --color-${name}: var(--wanoiro-${name});`));
    });
  }
});

describe("mix", () => {
  test("指定した割合で base に重ねる", () => {
    assert.equal(mix("#ffffff", "#000000", 0.25), "#404040");
    assert.equal(mix("#ff0000", "#0000ff", 0), "#0000ff");
    assert.equal(mix("#ff0000", "#0000ff", 1), "#ff0000");
  });
});

describe("toNeovim", () => {
  for (const theme of WANOIRO_THEMES) {
    const lua = toNeovim(theme);
    test(`${theme.id} が名前と background を設定する`, () => {
      assert.ok(lua.includes(`vim.g.colors_name = "wanoiro-${theme.id}"`));
      assert.ok(lua.includes(`vim.o.background = "${theme.appearance}"`));
    });

    test(`${theme.id} が全トークンの hex をクォートしたキーで持つ`, () => {
      for (const token of WANOIRO_THEME_TOKENS) {
        assert.ok(lua.includes(`  ["${token}"] = "${WANOIRO_HEX[theme.colors[token]]}",`), token);
      }
    });
  }
});

describe("toStarship", () => {
  const toml = toStarship(WANOIRO_THEMES);
  test("toSnake が camelCase を snake_case にする", () => {
    assert.equal(toSnake("onAccent"), "on_accent");
  });

  for (const theme of WANOIRO_THEMES) {
    test(`${theme.id} のパレットが全トークンの hex を持つ`, () => {
      const block = toml.split(`[palettes.wanoiro-${theme.id}]\n`)[1]?.split("\n\n")[0];
      assert.ok(block, theme.id);
      for (const token of WANOIRO_THEME_TOKENS) {
        assert.ok(block.includes(`${toSnake(token)} = "${WANOIRO_HEX[theme.colors[token]]}"`));
      }
    });
  }
});

describe("toWezterm", () => {
  for (const theme of WANOIRO_THEMES) {
    const toml = toWezterm(theme);
    const hex = (token: keyof typeof theme.colors): string => WANOIRO_HEX[theme.colors[token]];
    // The [colors] table alone: [colors.tab_bar] has a background of its own.
    const colorsTable = toml.split("\n[colors.tab_bar]")[0] ?? "";
    const list = (key: string): readonly string[] =>
      [
        ...(colorsTable.match(new RegExp(`^${key} = .*$`, "m"))?.[0] ?? "").matchAll(
          /#[0-9a-f]{6}/g,
        ),
      ].map((m) => m[0]);

    test(`${theme.id} が名前と地・文字の色を持つ`, () => {
      assert.ok(toml.includes(`name = "wanoiro-${theme.id}"`));
      assert.match(colorsTable, new RegExp(`^foreground = "${hex("foreground")}"$`, "m"));
      assert.match(colorsTable, new RegExp(`^background = "${hex("background")}"$`, "m"));
    });

    test(`${theme.id} の ansi と brights が8色ずつで、赤・緑・黄が状態のトークン`, () => {
      for (const key of ["ansi", "brights"]) {
        const colors = list(key);
        assert.equal(colors.length, 8, key);
        assert.deepEqual(colors.slice(1, 4), [hex("error"), hex("success"), hex("warning")]);
      }
    });
  }
});

describe("toTmux", () => {
  test("toTmuxOption がトークンを @wanoiro- 付きの kebab-case にする", () => {
    assert.equal(toTmuxOption("onAccent"), "@wanoiro-on-accent");
  });

  for (const theme of WANOIRO_THEMES) {
    const conf = toTmux(theme);
    const hex = (token: keyof typeof theme.colors): string => WANOIRO_HEX[theme.colors[token]];

    test(`${theme.id} が全トークンの hex をユーザーオプションに持つ`, () => {
      for (const token of WANOIRO_THEME_TOKENS) {
        assert.ok(conf.includes(`set -g ${toTmuxOption(token)} "${hex(token)}"\n`), token);
      }
    });

    test(`${theme.id} がステータスラインを surface の上に foreground で描く`, () => {
      assert.ok(
        conf.includes(`set -g status-style "fg=${hex("foreground")},bg=${hex("surface")}"\n`),
      );
    });

    test(`${theme.id} の各行が set -g と option と二重引用符の値だけでできている`, () => {
      for (const line of conf.split("\n").filter((l) => l !== "" && !l.startsWith("#"))) {
        assert.match(line, /^set -g [@a-z-]+ "[^"]+"$/, line);
      }
    });
  }
});

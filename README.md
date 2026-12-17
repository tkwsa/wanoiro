# wanoiro

[![npm version](https://img.shields.io/npm/v/wanoiro?logo=npm)](https://www.npmjs.com/package/wanoiro)
[![npm downloads](https://img.shields.io/npm/dm/wanoiro)](https://www.npmjs.com/package/wanoiro)
[![License](https://img.shields.io/github/license/tkwsa/wanoiro)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Color samples](https://img.shields.io/website?url=https%3A%2F%2Fwanoiro.tkwsa.dev&label=wanoiro.tkwsa.dev)](https://wanoiro.tkwsa.dev)

A palette of traditional Japanese colors, from the lacquer black of urushi ware to the vermilion of shrine gates.

The colors are grouped into five palettes by role, each named after a scene from Japanese nature, so they work together in UI design, syntax highlighting and illustration. Five themes built on them assign the colors to semantic tokens such as `background`, `accent` and `keyword`.

The colors and themes are available as CSS custom properties, SCSS, JavaScript / TypeScript, JSON and Tailwind CSS, and the themes also come as Neovim colorschemes, Starship palettes, WezTerm color schemes and tmux configs.

> wanoiro is in an early stage. Color values and usage guidelines may change before 1.0.

## Palettes

| Palette  | Meaning                 | Role                                                          | Colors                                                                                           |
| -------- | ----------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Sumi     | Ink                     | Backgrounds and surfaces in dark designs, text in bright ones | `shikkoku` `tetsukon` `koniro` `sumiiro` `nasukon` `aiiro` `nezumiiro` `rikyunezumi` `tetsuguro` |
| Kasumi   | Spring haze             | Backgrounds and surfaces in bright designs, text in dark ones | `kinari` `sakurairo` `mizuiro` `fujiiro` `tokiiro` `momoiro`                                     |
| Homura   | Flame                   | Errors, warnings and elements that must stand out             | `beniiro` `hiiro` `shuiro` `daidaiiro` `botaniro` `akaneiro`                                     |
| Minori   | Harvest                 | Highlights, pending states and warm secondary accents         | `azukiiro` `tanpopoiro` `yamabukiiro` `oudoiro` `kitsuneiro` `torinokoiro`                       |
| Komorebi | Sunlight through leaves | Primary accents, success states and links                     | `ruriiro` `matchairo` `asagiiro` `wakakusairo` `uguisuiro` `fukamidori` `sumireiro`              |

Each color is named by its romanized traditional name, such as `aiiro` for indigo. Hex values, meanings and usage notes for every color are in [`src/colors/`](src/colors/), one file per palette, and the palette descriptions are in [`src/palette.ts`](src/palette.ts).

## Themes

A theme assigns colors to 19 semantic tokens for one mood. Each theme is named after the palette it is built around, but may use colors from any palette. Every theme keeps to a ground, a few text colors and one or two accents.

| Theme    | Meaning                 | Appearance | Ground                  | Accents                 |
| -------- | ----------------------- | ---------- | ----------------------- | ----------------------- |
| Sumi     | Ink                     | dark       | `shikkoku` `tetsukon`   | `shuiro` `mizuiro`      |
| Kasumi   | Spring haze             | light      | `kinari` `sakurairo`    | `aiiro` `momoiro`       |
| Homura   | Flame                   | dark       | `tetsuguro` `shikkoku`  | `shuiro` `yamabukiiro`  |
| Minori   | Harvest                 | light      | `kinari` `torinokoiro`  | `azukiiro` `fukamidori` |
| Komorebi | Sunlight through leaves | dark       | `fukamidori` `shikkoku` | `matchairo` `asagiiro`  |

Tokens:

- Ground: `background` `surface` `selection` `border`
- Text: `foreground` `muted` `comment`
- Accents: `accent` `secondary` `onAccent` (text on `accent`)
- States: `error` `warning` `success` `info`
- Syntax: `keyword` `string` `function` `number` `type`

Themes favor the look of traditional color combinations over contrast, and do not guarantee WCAG contrast ratios. The full assignments are in [`src/themes/`](src/themes/), one file per theme.

## Installation and usage

CSS, SCSS, JavaScript / TypeScript, JSON and Tailwind CSS come from the npm package. Neovim, Starship, WezTerm and tmux read their files from this repository.

### CSS custom properties

**Install**

```sh
npm install wanoiro
```

Bundlers such as Vite and webpack resolve `wanoiro/css` through the package `exports`. Without a bundler, load the file from a CDN instead:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/wanoiro@0.3/dist/wanoiro.css">
```

Color values may change before 1.0, so pin a version in production, such as `wanoiro@0.3`.

**Use**

Every color is a custom property named `--wanoiro-<id>`.

```css
@import "wanoiro/css";

.button {
  background: var(--wanoiro-shuiro);
  color: var(--wanoiro-shikkoku);
}
```

To use a theme, set `data-wanoiro-theme` on an element. The theme's tokens, such as `--wanoiro-background` and `--wanoiro-on-accent`, are then defined inside it, and `color-scheme` follows the theme's appearance.

```html
<html data-wanoiro-theme="sumi">
```

```css
body {
  background: var(--wanoiro-background);
  color: var(--wanoiro-foreground);
}
```

### SCSS

**Install**

```sh
npm install wanoiro
```

Bundlers such as Vite and webpack resolve `wanoiro/scss`. With the Sass compiler alone (Dart Sass 1.71 or later), write `@use "pkg:wanoiro/scss"` and pass `--pkg-importer=node`, or `NodePackageImporter` from the JavaScript API.

**Use**

Every color is a variable named `$wanoiro-<id>`.

```scss
@use "wanoiro/scss" as *;

.link {
  color: $wanoiro-asagiiro;
}
```

Each theme is a map from token to color, such as `$wanoiro-theme-sumi`, and `$wanoiro-themes` maps theme ids to them. Map keys are kebab-case, like the CSS custom properties.

```scss
@use "sass:map";
@use "wanoiro/scss" as *;

.panel {
  background: map.get($wanoiro-theme-sumi, "surface");
}
```

### JavaScript / TypeScript

**Install**

```sh
npm install wanoiro
```

The package is ESM only and ships its own type definitions.

**Use**

```ts
import { WANOIRO_COLORS, WANOIRO_HEX, WANOIRO_PALETTES, WANOIRO_THEMES } from "wanoiro";

WANOIRO_HEX.aiiro; // "#165e83"

// Themes map tokens to color ids; look up the hex in WANOIRO_HEX.
const sumi = WANOIRO_THEMES.find((theme) => theme.id === "sumi");
sumi && WANOIRO_HEX[sumi.colors.accent]; // "#eb6101"
```

### JSON

**Install**

```sh
npm install wanoiro
```

**Use**

`wanoiro/json` is the list of colors, and `wanoiro/json/themes` the list of themes. Themes refer to colors by id. Import attributes (`with { type: "json" }`) need Node.js 18.20 or 20.10 and later.

```ts
import colors from "wanoiro/json" with { type: "json" };
import themes from "wanoiro/json/themes" with { type: "json" };
```

### Tailwind CSS

**Install**

Requires Tailwind CSS v4. Set up Tailwind CSS for your framework as in [its guide](https://tailwindcss.com/docs/installation), then add wanoiro:

```sh
npm install wanoiro
```

**Use**

Import wanoiro after Tailwind CSS in your main stylesheet. `wanoiro/tailwind` already includes `wanoiro/css`, so there is no need to import both.

```css
@import "tailwindcss";
@import "wanoiro/tailwind";
```

Every color gets color utilities, such as `bg-shikkoku`, and so does every theme token, such as `bg-background` and `text-on-accent`. The token utilities follow the `data-wanoiro-theme` attribute, so switching the attribute switches the theme. Outside an element with the attribute they have no color.

```html
<html data-wanoiro-theme="sumi">
  <body class="bg-background text-foreground">
    <button class="bg-accent text-on-accent">Save</button>
  </body>
</html>
```

### Neovim

**Install**

Requires `termguicolors`, which Neovim 0.10 and later turn on in terminals that support true color. This repository is a Neovim plugin, so install it with your plugin manager.

With [lazy.nvim](https://github.com/folke/lazy.nvim):

```lua
{
  "tkwsa/wanoiro",
  lazy = false,
  priority = 1000,
  config = function()
    vim.cmd.colorscheme("wanoiro-sumi")
  end,
}
```

With the built-in `vim.pack` (Neovim 0.12 or later):

```lua
vim.pack.add({ "https://github.com/tkwsa/wanoiro" })
vim.cmd.colorscheme("wanoiro-sumi")
```

**Use**

Each theme is a colorscheme named `wanoiro-<theme>`: `wanoiro-sumi`, `wanoiro-kasumi`, `wanoiro-homura`, `wanoiro-minori` and `wanoiro-komorebi`. Switch with `:colorscheme wanoiro-kasumi`. Each sets `background` to the theme's appearance, so there is no need to set it yourself.

### Starship

**Install**

Requires [Starship](https://starship.rs). Add the palettes in [`extras/starship/wanoiro.toml`](extras/starship/wanoiro.toml) to the end of your `starship.toml`:

```sh
curl -fsSL https://raw.githubusercontent.com/tkwsa/wanoiro/main/extras/starship/wanoiro.toml >> ~/.config/starship.toml
```

Run it once: TOML does not allow a table twice, so a second run breaks the whole file. To update the palettes, delete the existing `[palettes.wanoiro-*]` tables first. If you set `STARSHIP_CONFIG`, append to that file instead.

**Use**

Pick a palette with `palette` near the top of `starship.toml`, before any table such as `[character]`, and use the token names as colors in styles. Tokens with two words are snake_case, such as `on_accent`.

```toml
palette = "wanoiro-sumi"

[character]
success_symbol = "[>](bold accent)"
error_symbol = "[>](bold error)"

[directory]
style = "bold secondary"
```

### WezTerm

**Install**

Requires [WezTerm](https://wezterm.org). Each theme is a color scheme file in [`extras/wezterm/`](extras/wezterm). Put the files in `~/.config/wezterm/colors`, which WezTerm reads by default:

```sh
mkdir -p ~/.config/wezterm/colors
for theme in sumi kasumi homura minori komorebi; do
  curl -fsSL -o ~/.config/wezterm/colors/wanoiro-$theme.toml \
    https://raw.githubusercontent.com/tkwsa/wanoiro/main/extras/wezterm/wanoiro-$theme.toml
done
```

Running it again overwrites the files with the latest ones. To read them from a clone of this repository instead, add its `extras/wezterm` to `config.color_scheme_dirs`.

**Use**

Each theme is a color scheme named `wanoiro-<theme>`. Pick one in `wezterm.lua`:

```lua
config.color_scheme = "wanoiro-sumi"
```

Red, green and yellow in the ANSI palette are the theme's `error`, `success` and `warning`. No token stands for blue, magenta and cyan, so these come from fixed colors, one set for dark themes and one for light. With the default fancy tab bar, the title bar behind the tabs takes its color from `window_frame`, which a color scheme does not set. Set `config.window_frame` yourself, or use the retro tab bar (`use_fancy_tab_bar = false`) to color the whole bar.

### tmux

**Install**

Requires [tmux](https://github.com/tmux/tmux) 3.2 or later. Each theme is a config file in [`extras/tmux/`](extras/tmux). Put the files in `~/.config/tmux`:

```sh
mkdir -p ~/.config/tmux
for theme in sumi kasumi homura minori komorebi; do
  curl -fsSL -o ~/.config/tmux/wanoiro-$theme.conf \
    https://raw.githubusercontent.com/tkwsa/wanoiro/main/extras/tmux/wanoiro-$theme.conf
done
```

Running it again overwrites the files with the latest ones.

**Use**

Load one from `tmux.conf`, then reload `tmux.conf` with `tmux source-file` or restart tmux:

```tmux
source-file ~/.config/tmux/wanoiro-sumi.conf
```

It sets the status line, window list, pane borders and numbers, messages, copy mode and clock. It does not change `status-left`, `status-right` or the window formats. Every token is stored in a user option named `@wanoiro-<token>`, kebab-case like `@wanoiro-on-accent`, so your own formats can use the theme's colors:

```tmux
set -g status-left "#[fg=#{@wanoiro-on-accent},bg=#{@wanoiro-accent},bold] #S #[default] "
```

The colors are 24-bit hex values. If tmux does not know that the outer terminal supports them, it rounds them to the nearest of 256 colors, and the dark grounds shift. Tell tmux with `terminal-features`, using the `TERM` of the outer terminal:

```tmux
set -as terminal-features ",xterm-256color:RGB"
```

Load the theme before the lines that change styles, so your own settings win. Use the same theme in your terminal, such as the WezTerm color scheme, so the panes and the status line match.

## Development

Every format is generated from [`src/color.ts`](src/color.ts), [`src/palette.ts`](src/palette.ts) and [`src/theme.ts`](src/theme.ts), the single source of the colors, palettes and themes.

```sh
pnpm install
pnpm build       # dist/: JS, type definitions, CSS, SCSS, JSON, Tailwind CSS
pnpm build:extras # colors/ and extras/: Neovim colorschemes, Starship palettes, WezTerm color schemes and tmux configs, which are committed
pnpm typecheck
pnpm check       # Biome format and lint
pnpm test        # Color, palette and theme data, every generated format, and the public API
pnpm check:pack  # Type resolution of the packed package (arethetypeswrong)
```

The color reference site lives in [`site/`](site), an Astro project in the same pnpm workspace. It depends on this package through `workspace:*` and reads the built `dist/`, so each command builds the package first.

```sh
pnpm dev:site    # Dev server at http://localhost:4321
pnpm build:site  # Static site into site/dist/
pnpm check:site  # Type-check the site (astro check)
```

The site pins TypeScript 6 while the package uses TypeScript 7, because `astro check` does not support TypeScript 7 yet.

## License

[MIT](LICENSE)

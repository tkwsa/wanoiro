# wanoiro

[![npm version](https://img.shields.io/npm/v/wanoiro?logo=npm)](https://www.npmjs.com/package/wanoiro)
[![npm downloads](https://img.shields.io/npm/dm/wanoiro)](https://www.npmjs.com/package/wanoiro)
[![License](https://img.shields.io/github/license/tkwsa/wanoiro)](LICENSE)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Color samples](https://img.shields.io/website?url=https%3A%2F%2Fwanoiro.tkwsa.dev&label=wanoiro.tkwsa.dev)](https://wanoiro.tkwsa.dev)

A palette of traditional Japanese colors, from the lacquer black of urushi ware to the vermilion of shrine gates.

The colors are grouped into five palettes by role, each named after a scene from Japanese nature, so they work together in UI design, syntax highlighting and illustration.

> wanoiro is in an early stage. Color values and usage guidelines may change before 1.0.

## Palettes

| Palette  | Meaning                 | Role                                                          | Colors                                                                                           |
| -------- | ----------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------ |
| Sumi     | Ink                     | Backgrounds and surfaces in dark designs, text in bright ones | `shikkoku` `tetsukon` `koniro` `sumiiro` `nasukon` `aiiro` `nezumiiro` `rikyunezumi` `tetsuguro` |
| Kasumi   | Spring haze             | Backgrounds and surfaces in bright designs, text in dark ones | `kinari` `sakurairo` `mizuiro` `fujiiro` `tokiiro` `momoiro`                                     |
| Homura   | Flame                   | Errors, warnings and elements that must stand out             | `beniiro` `hiiro` `shuiro` `daidaiiro` `botaniro` `akaneiro`                                     |
| Minori   | Harvest                 | Highlights, pending states and warm secondary accents         | `azukiiro` `tanpopoiro` `yamabukiiro` `oudoiro` `kitsuneiro` `torinokoiro`                       |
| Komorebi | Sunlight through leaves | Primary accents, success states and links                     | `ruriiro` `matchairo` `asagiiro` `wakakusairo` `uguisuiro` `fukamidori` `sumireiro`              |

Each color is named by its romanized traditional name, such as `aiiro` for indigo. Hex values, meanings and usage notes for every color are in [`src/color.ts`](src/color.ts), and the palette descriptions are in [`src/palette.ts`](src/palette.ts).

## Themes

A theme assigns colors to 19 semantic tokens for one mood. Each theme is named after the palette it is built around, but may use colors from any palette. Every theme keeps to a ground, a few text colors and one or two accents, and gives the remaining tokens muted grays and browns.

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

Themes favor the look of traditional color combinations over contrast, and do not guarantee WCAG contrast ratios for tokens other than `foreground`. The full assignments are in [`src/theme.ts`](src/theme.ts).

## Usage

The CSS and SCSS paths below are resolved through the package `exports`, which bundlers such as Vite and webpack support. With the plain Sass compiler, use `@use "pkg:wanoiro/scss"` together with `NodePackageImporter`.

### CSS custom properties

```css
@import "wanoiro/css";

.button {
  background: var(--wanoiro-shuiro);
  color: var(--wanoiro-shikkoku);
}
```

Each theme sets its tokens as custom properties, such as `--wanoiro-background` and `--wanoiro-on-accent`, on elements with a `data-wanoiro-theme` attribute. It also sets `color-scheme` to the theme's appearance.

```html
<body data-wanoiro-theme="sumi">
```

```css
body {
  background: var(--wanoiro-background);
  color: var(--wanoiro-foreground);
}
```

### SCSS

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

```ts
import { WANOIRO_COLORS, WANOIRO_HEX, WANOIRO_PALETTES, WANOIRO_THEMES } from "wanoiro";

WANOIRO_HEX.aiiro; // "#165e83"

// Themes map tokens to color ids; look up the hex in WANOIRO_HEX.
const sumi = WANOIRO_THEMES.find((theme) => theme.id === "sumi");
sumi && WANOIRO_HEX[sumi.colors.accent]; // "#eb6101"
```

### JSON

```ts
import colors from "wanoiro/json" with { type: "json" };
import themes from "wanoiro/json/themes" with { type: "json" };
```

## Development

Every format is generated from [`src/color.ts`](src/color.ts), [`src/palette.ts`](src/palette.ts) and [`src/theme.ts`](src/theme.ts), the single source of the colors, palettes and themes.

```sh
pnpm install
pnpm build       # dist/: JS, type definitions, CSS, SCSS, JSON
pnpm typecheck
pnpm check       # Biome format and lint
pnpm test        # Color, palette and theme data, generated CSS/SCSS/JSON, and the public API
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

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

| Palette  | Meaning                 | Role                                                          | Colors                                                                                            |
| -------- | ----------------------- | ------------------------------------------------------------- | ------------------------------------------------------------------------------------------------- |
| Sumi     | Ink                     | Backgrounds and surfaces in dark designs, text in bright ones | `shikkoku` `tetsukon` `koniro` `sumiiro` `nasukon` `aiiro` `nezumiiro` `rikyunezumi`              |
| Kasumi   | Spring haze             | Backgrounds and surfaces in bright designs, text in dark ones | `gofuniro` `kinari` `sakurairo` `mizuiro` `fujiiro` `tokiiro` `momoiro`                           |
| Homura   | Flame                   | Errors, warnings and elements that must stand out             | `beniiro` `hiiro` `shuiro` `daidaiiro` `botaniro` `akaneiro`                                      |
| Minori   | Harvest                 | Highlights, pending states and warm secondary accents         | `azukiiro` `tanpopoiro` `yamabukiiro` `oudoiro` `kitsuneiro`                                      |
| Komorebi | Sunlight through leaves | Primary accents, success states and links                     | `ruriiro` `matchairo` `edomurasaki` `asagiiro` `wakakusairo` `uguisuiro` `fukamidori` `sumireiro` |

Each color is named by its romanized traditional name, such as `aiiro` for indigo. Hex values, meanings and usage notes for every color are in [`src/color.ts`](src/color.ts), and the palette descriptions are in [`src/palette.ts`](src/palette.ts).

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

### SCSS

```scss
@use "wanoiro/scss" as *;

.link {
  color: $wanoiro-asagiiro;
}
```

### JavaScript / TypeScript

```ts
import { WANOIRO_COLORS, WANOIRO_HEX, WANOIRO_PALETTES } from "wanoiro";

WANOIRO_HEX.aiiro; // "#165e83"
```

### JSON

```ts
import colors from "wanoiro/json" with { type: "json" };
```

## Development

Every format is generated from [`src/color.ts`](src/color.ts) and [`src/palette.ts`](src/palette.ts), the single source of the colors and palettes.

```sh
pnpm install
pnpm build       # dist/: JS, type definitions, CSS, SCSS, JSON
pnpm typecheck
pnpm check       # Biome format and lint
pnpm test        # Color and palette data, generated CSS/SCSS/JSON, and the public API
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

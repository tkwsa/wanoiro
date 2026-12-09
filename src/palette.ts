import type { WANOIRO_PALETTE_IDS } from "./palette-id.ts";
import type { WanoiroPalette } from "./type.ts";
import type { Assert, Equals } from "./type-assert.ts";

export const WANOIRO_PALETTES = [
  {
    id: "sumi",
    name: "Sumi",
    meaning: "Ink",
    description:
      "Deep, quiet tones of ink, lacquer and indigo that ground every design. Use them as backgrounds and surfaces in dark designs, and as text in bright ones.",
  },
  {
    id: "kasumi",
    name: "Kasumi",
    meaning: "Spring haze",
    description:
      "Pale, airy tones like haze over spring hills. Use them as backgrounds and soft surfaces in bright designs, and as text and highlights in dark ones.",
  },
  {
    id: "homura",
    name: "Homura",
    meaning: "Flame",
    description:
      "Warm reds and oranges that demand attention. Reserve them for errors, warnings and the few elements that must stand out.",
  },
  {
    id: "minori",
    name: "Minori",
    meaning: "Harvest",
    description:
      "Golden and earthen tones from ripened rice fields. Use them for warm accents, warnings and the surfaces of warm bright designs.",
  },
  {
    id: "komorebi",
    name: "Komorebi",
    meaning: "Sunlight through leaves",
    description:
      "Greens, blues and violets seen through the leaves of a forest. Use them for accents, success states and the base of deep green dark designs.",
  },
] as const satisfies readonly WanoiroPalette[];

type _WanoiroPaletteIdCheck = Assert<
  Equals<(typeof WANOIRO_PALETTE_IDS)[number], (typeof WANOIRO_PALETTES)[number]["id"]>
>;

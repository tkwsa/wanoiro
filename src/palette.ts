import type { WANOIRO_PALETTE_IDS } from "./palette-id.ts";
import type { WanoiroPalette } from "./type.ts";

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
      "Golden and earthen tones from ripened rice fields. Use them for highlights, pending states and warm secondary accents.",
  },
  {
    id: "komorebi",
    name: "Komorebi",
    meaning: "Sunlight through leaves",
    description:
      "Greens, blues and violets seen through the leaves of a forest. Use them for primary accents, success states and links.",
  },
] as const satisfies readonly WanoiroPalette[];

type Equals<A, B> = [A] extends [B] ? ([B] extends [A] ? true : false) : false;
type Assert<T extends true> = T;

type _WanoiroPaletteIdCheck = Assert<
  Equals<(typeof WANOIRO_PALETTE_IDS)[number], (typeof WANOIRO_PALETTES)[number]["id"]>
>;

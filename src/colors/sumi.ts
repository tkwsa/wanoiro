import type { WanoiroColor } from "../type.ts";

/** Colors of the Sumi palette. */
export const SUMI_COLORS = [
  {
    id: "shikkoku",
    name: "Shikkoku",
    meaning: "Lacquer black",
    palette: "sumi",
    hex: "#0d0015",
    summary: "The deep, glossy black of urushi lacquerware, the origin of the palette.",
    usage:
      "Base background in dark designs; surfaces such as panels in warm and deep green dark designs, darker than the base.",
  },
  {
    id: "tetsuguro",
    name: "Tetsuguro",
    meaning: "Iron black",
    palette: "sumi",
    hex: "#281a14",
    summary: "A deep brown-black with the warmth of iron.",
    usage: "Warm base background in dark designs; body text in warm bright designs.",
  },
  {
    id: "tetsukon",
    name: "Tetsukon",
    meaning: "Iron navy",
    palette: "sumi",
    hex: "#17184b",
    summary: "A navy so dark it reads like tempered iron.",
    usage: "Raised surfaces such as panels and cards in dark designs.",
  },
  {
    id: "koniro",
    name: "Koniro",
    meaning: "Navy blue",
    palette: "sumi",
    hex: "#223a70",
    summary: "The navy of indigo-dyed work clothes worn by Edo craftsmen.",
    usage: "Selection backgrounds in dark designs; type names in bright designs.",
  },
  {
    id: "sumiiro",
    name: "Sumiiro",
    meaning: "Ink black",
    palette: "sumi",
    hex: "#595857",
    summary: "The soft black of ink ground from an ink stick.",
    usage:
      "Body text and muted text in bright designs where pure black feels harsh; borders in dark designs.",
  },
  {
    id: "nasukon",
    name: "Nasukon",
    meaning: "Eggplant navy",
    palette: "sumi",
    hex: "#824880",
    summary: "The glossy purple of a ripe eggplant skin.",
    usage: "Keywords in code in bright designs.",
  },
  {
    id: "aiiro",
    name: "Aiiro",
    meaning: "Indigo",
    palette: "sumi",
    hex: "#165e83",
    summary: "The deep blue of indigo-dyed cloth.",
    usage:
      "Primary accent, links and info states in bright designs; functions and type names in code.",
  },
  {
    id: "nezumiiro",
    name: "Nezumiiro",
    meaning: "Mouse gray",
    palette: "sumi",
    hex: "#949495",
    summary: "A plain, even gray between ink and paper.",
    usage: "Muted text and comments in both dark and bright designs.",
  },
  {
    id: "rikyunezumi",
    name: "Rikyunezumi",
    meaning: "Rikyu gray",
    palette: "sumi",
    hex: "#888e7e",
    summary: "A green-tinged gray named after the tea master Sen no Rikyu.",
    usage: "Comments, placeholders and muted text.",
  },
] as const satisfies readonly WanoiroColor[];

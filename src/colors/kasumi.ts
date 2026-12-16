import type { WanoiroColor } from "../type.ts";

/** Colors of the Kasumi palette. */
export const KASUMI_COLORS = [
  {
    id: "kinari",
    name: "Kinari",
    meaning: "Unbleached cloth",
    palette: "kasumi",
    hex: "#fbfaf5",
    summary: "The warm off-white of undyed cotton and silk.",
    usage:
      "Base background and text on accents in bright designs; body text and text on accents in dark designs.",
  },
  {
    id: "sakurairo",
    name: "Sakurairo",
    meaning: "Cherry blossom",
    palette: "kasumi",
    hex: "#fef4f4",
    summary: "The faint pink of cherry blossom petals.",
    usage: "Raised surfaces such as panels and cards in bright designs.",
  },
  {
    id: "mizuiro",
    name: "Mizuiro",
    meaning: "Water blue",
    palette: "kasumi",
    hex: "#bce2e8",
    summary: "The pale blue of clear water.",
    usage:
      "Secondary accent, info states and functions in dark designs; selection backgrounds in bright designs.",
  },
  {
    id: "fujiiro",
    name: "Fujiiro",
    meaning: "Wisteria",
    palette: "kasumi",
    hex: "#bbbcde",
    summary: "The cool lilac of hanging wisteria blossoms.",
    usage: "Type names in dark designs; borders in bright designs.",
  },
  {
    id: "tokiiro",
    name: "Tokiiro",
    meaning: "Crested ibis pink",
    palette: "kasumi",
    hex: "#f4b3c2",
    summary: "The pink glow under the wings of the crested ibis.",
    usage: "Soft error states and numbers in deep green dark designs.",
  },
  {
    id: "momoiro",
    name: "Momoiro",
    meaning: "Peach blossom pink",
    palette: "kasumi",
    hex: "#f09199",
    summary: "The warm pink of peach blossoms in spring.",
    usage: "Secondary accent in bright designs.",
  },
] as const satisfies readonly WanoiroColor[];

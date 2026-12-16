import type { WanoiroColor } from "../type.ts";

/** Colors of the Minori palette. */
export const MINORI_COLORS = [
  {
    id: "azukiiro",
    name: "Azukiiro",
    meaning: "Red bean",
    palette: "minori",
    hex: "#96514d",
    summary: "The muted red-brown of azuki beans used in Japanese sweets.",
    usage:
      "Muted primary accent, keywords and numbers in bright designs; selection backgrounds in warm dark designs.",
  },
  {
    id: "tanpopoiro",
    name: "Tanpopoiro",
    meaning: "Dandelion yellow",
    palette: "minori",
    hex: "#ffd900",
    summary: "The bright yellow of a dandelion in the sun.",
    usage:
      "Not used in the bundled themes. A vivid yellow for small highlights, such as search matches.",
  },
  {
    id: "yamabukiiro",
    name: "Yamabukiiro",
    meaning: "Kerria gold",
    palette: "minori",
    hex: "#f8b500",
    summary: "The golden yellow of kerria flowers.",
    usage: "Secondary accent, functions and warnings in dark designs.",
  },
  {
    id: "oudoiro",
    name: "Oudoiro",
    meaning: "Yellow ochre",
    palette: "minori",
    hex: "#c39143",
    summary: "The earthy yellow of ochre clay.",
    usage:
      "Warnings, numbers and type names; a muted yellow that works in both dark and bright designs.",
  },
  {
    id: "kitsuneiro",
    name: "Kitsuneiro",
    meaning: "Fox brown",
    palette: "minori",
    hex: "#c38743",
    summary: "The golden brown of a fox's coat.",
    usage: "Strings in warm dark designs; warnings and borders in warm bright designs.",
  },
  {
    id: "torinokoiro",
    name: "Torinokoiro",
    meaning: "Eggshell",
    palette: "minori",
    hex: "#fff1cf",
    summary: "The pale cream of an eggshell, which also gave torinoko washi paper its name.",
    usage:
      "Raised surfaces in warm bright designs; body text and text on accents in warm dark designs.",
  },
] as const satisfies readonly WanoiroColor[];

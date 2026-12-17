import type { WanoiroTheme } from "../type.ts";

/** The Sumi theme. */
export const SUMI_THEME = {
  id: "sumi",
  name: "Sumi",
  meaning: "Ink",
  description: "Vermilion seal on lacquer black, with a touch of pale indigo.",
  appearance: "dark",
  colors: {
    background: "shikkoku",
    surface: "tetsukon",
    selection: "koniro",
    border: "sumiiro",
    foreground: "kinari",
    muted: "nezumiiro",
    comment: "rikyunezumi",
    accent: "shuiro",
    secondary: "mizuiro",
    onAccent: "kinari",
    error: "beniiro",
    warning: "oudoiro",
    success: "matchairo",
    info: "mizuiro",
    keyword: "shuiro",
    string: "matchairo",
    function: "mizuiro",
    number: "oudoiro",
    type: "fujiiro",
  },
} as const satisfies WanoiroTheme;

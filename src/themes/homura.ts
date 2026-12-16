import type { WanoiroTheme } from "../type.ts";

/** The Homura theme. */
export const HOMURA_THEME = {
  id: "homura",
  name: "Homura",
  meaning: "Flame",
  description: "Vermilion and gold embers glowing on iron black, like a night bonfire.",
  appearance: "dark",
  colors: {
    background: "tetsuguro",
    surface: "shikkoku",
    selection: "azukiiro",
    border: "sumiiro",
    foreground: "torinokoiro",
    muted: "nezumiiro",
    comment: "nezumiiro",
    accent: "shuiro",
    secondary: "yamabukiiro",
    onAccent: "torinokoiro",
    error: "beniiro",
    warning: "daidaiiro",
    success: "matchairo",
    info: "mizuiro",
    keyword: "shuiro",
    string: "kitsuneiro",
    function: "yamabukiiro",
    number: "daidaiiro",
    type: "oudoiro",
  },
} as const satisfies WanoiroTheme;

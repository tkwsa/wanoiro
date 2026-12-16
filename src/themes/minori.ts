import type { WanoiroTheme } from "../type.ts";

/** The Minori theme. */
export const MINORI_THEME = {
  id: "minori",
  name: "Minori",
  meaning: "Harvest",
  description: "Red beans and young rice on eggshell paper, with the warmth of autumn earth.",
  appearance: "light",
  colors: {
    background: "kinari",
    surface: "torinokoiro",
    selection: "matchairo",
    border: "kitsuneiro",
    foreground: "tetsuguro",
    muted: "sumiiro",
    comment: "rikyunezumi",
    accent: "azukiiro",
    secondary: "fukamidori",
    onAccent: "torinokoiro",
    error: "akaneiro",
    warning: "kitsuneiro",
    success: "uguisuiro",
    info: "aiiro",
    keyword: "azukiiro",
    string: "uguisuiro",
    function: "fukamidori",
    number: "oudoiro",
    type: "aiiro",
  },
} as const satisfies WanoiroTheme;

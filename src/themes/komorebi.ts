import type { WanoiroTheme } from "../type.ts";

/** The Komorebi theme. */
export const KOMOREBI_THEME = {
  id: "komorebi",
  name: "Komorebi",
  meaning: "Sunlight through leaves",
  description: "Matcha and kerria-gold light falling through a deep green forest.",
  appearance: "dark",
  colors: {
    background: "fukamidori",
    surface: "shikkoku",
    selection: "uguisuiro",
    border: "uguisuiro",
    foreground: "kinari",
    muted: "rikyunezumi",
    comment: "rikyunezumi",
    accent: "matchairo",
    secondary: "asagiiro",
    onAccent: "fukamidori",
    error: "tokiiro",
    warning: "yamabukiiro",
    success: "wakakusairo",
    info: "mizuiro",
    keyword: "asagiiro",
    string: "matchairo",
    function: "yamabukiiro",
    number: "tokiiro",
    type: "fujiiro",
  },
} as const satisfies WanoiroTheme;

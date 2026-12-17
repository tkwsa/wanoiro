import type { WanoiroTheme } from "../type.ts";

/** The Kasumi theme. */
export const KASUMI_THEME = {
  id: "kasumi",
  name: "Kasumi",
  meaning: "Spring haze",
  description: "Soft ink and indigo on unbleached cloth, under a haze of cherry blossoms.",
  appearance: "light",
  colors: {
    background: "kinari",
    surface: "sakurairo",
    selection: "mizuiro",
    border: "fujiiro",
    foreground: "sumiiro",
    muted: "nezumiiro",
    comment: "nezumiiro",
    accent: "aiiro",
    secondary: "momoiro",
    onAccent: "kinari",
    error: "akaneiro",
    warning: "oudoiro",
    success: "uguisuiro",
    info: "aiiro",
    keyword: "nasukon",
    string: "uguisuiro",
    function: "aiiro",
    number: "azukiiro",
    type: "koniro",
  },
} as const satisfies WanoiroTheme;

import type { WanoiroColor } from "../type.ts";

/** Colors of the Homura palette. */
export const HOMURA_COLORS = [
  {
    id: "beniiro",
    name: "Beniiro",
    meaning: "Safflower crimson",
    palette: "homura",
    hex: "#d7003a",
    summary: "The vivid crimson pressed from safflower petals.",
    usage: "Error states and destructive actions in dark designs.",
  },
  {
    id: "hiiro",
    name: "Hiiro",
    meaning: "Scarlet",
    palette: "homura",
    hex: "#d3381c",
    summary: "A bright scarlet with a hint of fire.",
    usage:
      "Not used in the bundled themes. A vivid red for small highlights, such as notification counts.",
  },
  {
    id: "shuiro",
    name: "Shuiro",
    meaning: "Vermilion",
    palette: "homura",
    hex: "#eb6101",
    summary: "The vermilion of shrine gates.",
    usage: "Primary accent and keywords in dark designs.",
  },
  {
    id: "daidaiiro",
    name: "Daidaiiro",
    meaning: "Bitter orange",
    palette: "homura",
    hex: "#ee7800",
    summary: "The orange of a ripe bitter orange.",
    usage: "Warnings and numbers in warm dark designs.",
  },
  {
    id: "botaniro",
    name: "Botaniro",
    meaning: "Peony magenta",
    palette: "homura",
    hex: "#e7609e",
    summary: "The rich magenta of a peony in full bloom.",
    usage:
      "Not used in the bundled themes. A vivid magenta for small highlights, such as decorative marks.",
  },
  {
    id: "akaneiro",
    name: "Akaneiro",
    meaning: "Madder red",
    palette: "homura",
    hex: "#b7282e",
    summary: "The deep red dyed from madder root, one of the oldest dyes in Japan.",
    usage: "Error states and destructive actions in bright designs.",
  },
] as const satisfies readonly WanoiroColor[];

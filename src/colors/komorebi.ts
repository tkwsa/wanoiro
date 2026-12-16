import type { WanoiroColor } from "../type.ts";

/** Colors of the Komorebi palette. */
export const KOMOREBI_COLORS = [
  {
    id: "ruriiro",
    name: "Ruriiro",
    meaning: "Lapis lazuli",
    palette: "komorebi",
    hex: "#1e50a2",
    summary: "The precious blue of lapis lazuli, one of the seven treasures of Buddhism.",
    usage:
      "Not used in the bundled themes. A vivid blue for small highlights, such as links in a document.",
  },
  {
    id: "matchairo",
    name: "Matchairo",
    meaning: "Matcha green",
    palette: "komorebi",
    hex: "#c5c56a",
    summary: "The soft green of whisked matcha tea.",
    usage:
      "Success states and strings in dark designs; primary accent in deep green dark designs; selection backgrounds in warm bright designs.",
  },
  {
    id: "asagiiro",
    name: "Asagiiro",
    meaning: "Pale green onion",
    palette: "komorebi",
    hex: "#00a3af",
    summary: "A clear teal named after young green onion leaves.",
    usage: "Secondary accent and keywords in deep green dark designs.",
  },
  {
    id: "wakakusairo",
    name: "Wakakusairo",
    meaning: "Young grass",
    palette: "komorebi",
    hex: "#c3d825",
    summary: "The fresh yellow-green of early spring grass.",
    usage: "Success states in deep green dark designs.",
  },
  {
    id: "uguisuiro",
    name: "Uguisuiro",
    meaning: "Bush warbler green",
    palette: "komorebi",
    hex: "#928c36",
    summary: "The olive green of the bush warbler's feathers.",
    usage:
      "Success states and strings in bright designs; selection backgrounds and borders in deep green dark designs.",
  },
  {
    id: "fukamidori",
    name: "Fukamidori",
    meaning: "Deep green",
    palette: "komorebi",
    hex: "#00552e",
    summary: "The deep green of a dense forest.",
    usage:
      "Base background and text on accents in deep green dark designs; secondary accent and functions in warm bright designs.",
  },
  {
    id: "sumireiro",
    name: "Sumireiro",
    meaning: "Violet",
    palette: "komorebi",
    hex: "#7058a3",
    summary: "The blue-violet of wild violets.",
    usage:
      "Not used in the bundled themes. A vivid violet for small highlights, such as visited links.",
  },
] as const satisfies readonly WanoiroColor[];

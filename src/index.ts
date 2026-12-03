export type WanoiroGroupId = "sumi" | "kasumi" | "homura" | "minori" | "komorebi";

export type WanoiroGroup = {
  readonly id: WanoiroGroupId;
  readonly name: string;
  /** English meaning of the palette name */
  readonly meaning: string;
  /** What the palette is for */
  readonly description: string;
};

export type WanoiroColor = {
  /** Romanized key used for CSS variables and object keys */
  readonly id: string;
  /** Display name */
  readonly name: string;
  /** English meaning of the traditional name */
  readonly meaning: string;
  readonly group: WanoiroGroupId;
  /** #rrggbb */
  readonly hex: `#${string}`;
  /** One-line character of the color */
  readonly summary: string;
  /** Recommended usage */
  readonly usage: string;
};

export const GROUPS = [
  {
    id: "sumi",
    name: "Sumi",
    meaning: "Ink",
    description:
      "Deep, quiet tones of ink, lacquer and indigo that ground every design. Use them as backgrounds and surfaces in dark designs, and as text in bright ones.",
  },
  {
    id: "kasumi",
    name: "Kasumi",
    meaning: "Spring haze",
    description:
      "Pale, airy tones like haze over spring hills. Use them as backgrounds and soft surfaces in bright designs, and as text and highlights in dark ones.",
  },
  {
    id: "homura",
    name: "Homura",
    meaning: "Flame",
    description:
      "Warm reds and oranges that demand attention. Reserve them for errors, warnings and the few elements that must stand out.",
  },
  {
    id: "minori",
    name: "Minori",
    meaning: "Harvest",
    description:
      "Golden and earthen tones from ripened rice fields. Use them for highlights, pending states and warm secondary accents.",
  },
  {
    id: "komorebi",
    name: "Komorebi",
    meaning: "Sunlight through leaves",
    description:
      "Greens, blues and violets seen through the leaves of a forest. Use them for primary accents, success states and links.",
  },
] as const satisfies readonly WanoiroGroup[];

export const COLORS = [
  // Sumi
  {
    id: "shikkoku",
    name: "Shikkoku",
    meaning: "Lacquer black",
    group: "sumi",
    hex: "#0d0015",
    summary: "The deep, glossy black of urushi lacquerware, the origin of the palette.",
    usage: "Base background in dark designs; the strongest text in bright designs.",
  },
  {
    id: "tetsukon",
    name: "Tetsukon",
    meaning: "Iron navy",
    group: "sumi",
    hex: "#17184b",
    summary: "A navy so dark it reads like tempered iron.",
    usage: "Elevated surfaces such as panels and cards in dark designs.",
  },
  {
    id: "koniro",
    name: "Koniro",
    meaning: "Navy blue",
    group: "sumi",
    hex: "#223a70",
    summary: "The navy of indigo-dyed work clothes worn by Edo craftsmen.",
    usage: "Selection backgrounds and active lines in dark designs.",
  },
  {
    id: "sumiiro",
    name: "Sumiiro",
    meaning: "Ink black",
    group: "sumi",
    hex: "#595857",
    summary: "The soft black of ink ground from an ink stick.",
    usage: "Body text in bright designs where pure black feels too harsh; borders in dark designs.",
  },
  {
    id: "nasukon",
    name: "Nasukon",
    meaning: "Eggplant navy",
    group: "sumi",
    hex: "#824880",
    summary: "The glossy purple of a ripe eggplant skin.",
    usage: "Elevated surfaces and selection backgrounds in dark designs.",
  },
  {
    id: "aiiro",
    name: "Aiiro",
    meaning: "Indigo",
    group: "sumi",
    hex: "#165e83",
    summary: "The deep blue of indigo-dyed cloth.",
    usage: "Headers, sidebars and active panels; headings and strong text in bright designs.",
  },
  {
    id: "nezumiiro",
    name: "Nezumiiro",
    meaning: "Mouse gray",
    group: "sumi",
    hex: "#949495",
    summary: "A plain, even gray between ink and paper.",
    usage: "Borders, dividers, comments and disabled elements in both dark and bright designs.",
  },
  {
    id: "rikyunezumi",
    name: "Rikyunezumi",
    meaning: "Rikyu gray",
    group: "sumi",
    hex: "#888e7e",
    summary: "A green-tinged gray named after the tea master Sen no Rikyu.",
    usage: "Comments, placeholders and secondary text.",
  },
  // Kasumi
  {
    id: "gofuniro",
    name: "Gofuniro",
    meaning: "Shell white",
    group: "kasumi",
    hex: "#fffffc",
    summary: "The bright white of pigment ground from seashells, used in Japanese painting.",
    usage: "Base background in bright designs; the brightest text in dark designs.",
  },
  {
    id: "kinari",
    name: "Kinari",
    meaning: "Unbleached cloth",
    group: "kasumi",
    hex: "#fbfaf5",
    summary: "The warm off-white of undyed cotton and silk.",
    usage: "Elevated surfaces such as panels and cards in bright designs.",
  },
  {
    id: "sakurairo",
    name: "Sakurairo",
    meaning: "Cherry blossom",
    group: "kasumi",
    hex: "#fef4f4",
    summary: "The faint pink of cherry blossom petals.",
    usage: "Selection and hover backgrounds in bright designs.",
  },
  {
    id: "mizuiro",
    name: "Mizuiro",
    meaning: "Water blue",
    group: "kasumi",
    hex: "#bce2e8",
    summary: "The pale blue of clear water.",
    usage: "Background tint and info banners in bright designs; body text in dark designs.",
  },
  {
    id: "fujiiro",
    name: "Fujiiro",
    meaning: "Wisteria",
    group: "kasumi",
    hex: "#bbbcde",
    summary: "The cool lilac of hanging wisteria blossoms.",
    usage: "Secondary surfaces and hover states in bright designs; muted text in dark designs.",
  },
  {
    id: "tokiiro",
    name: "Tokiiro",
    meaning: "Crested ibis pink",
    group: "kasumi",
    hex: "#f4b3c2",
    summary: "The pink glow under the wings of the crested ibis.",
    usage: "Badges, tags and gentle highlights.",
  },
  {
    id: "momoiro",
    name: "Momoiro",
    meaning: "Peach blossom pink",
    group: "kasumi",
    hex: "#f09199",
    summary: "The warm pink of peach blossoms in spring.",
    usage: "Decorative accents and illustrations; soft emphasis next to Homura colors.",
  },
  // Homura
  {
    id: "beniiro",
    name: "Beniiro",
    meaning: "Safflower crimson",
    group: "homura",
    hex: "#d7003a",
    summary: "The vivid crimson pressed from safflower petals.",
    usage: "Error states, destructive actions and deleted lines in diffs.",
  },
  {
    id: "hiiro",
    name: "Hiiro",
    meaning: "Scarlet",
    group: "homura",
    hex: "#d3381c",
    summary: "A bright scarlet with a hint of fire.",
    usage: "Critical alerts and notification counts.",
  },
  {
    id: "shuiro",
    name: "Shuiro",
    meaning: "Vermilion",
    group: "homura",
    hex: "#eb6101",
    summary: "The vermilion of shrine gates.",
    usage: "Call-to-action buttons and keywords in syntax highlighting.",
  },
  {
    id: "daidaiiro",
    name: "Daidaiiro",
    meaning: "Bitter orange",
    group: "homura",
    hex: "#ee7800",
    summary: "The orange of a ripe bitter orange.",
    usage: "Warnings and modified lines in diffs.",
  },
  {
    id: "botaniro",
    name: "Botaniro",
    meaning: "Peony magenta",
    group: "homura",
    hex: "#e7609e",
    summary: "The rich magenta of a peony in full bloom.",
    usage: "Special accents, constants and numbers in syntax highlighting.",
  },
  {
    id: "akaneiro",
    name: "Akaneiro",
    meaning: "Madder red",
    group: "homura",
    hex: "#b7282e",
    summary: "The deep red dyed from madder root, one of the oldest dyes in Japan.",
    usage: "Error backgrounds and badges, and pressed states of red elements.",
  },
  // Minori
  {
    id: "azukiiro",
    name: "Azukiiro",
    meaning: "Red bean",
    group: "minori",
    hex: "#96514d",
    summary: "The muted red-brown of azuki beans used in Japanese sweets.",
    usage: "Warm muted accents and parameters in syntax highlighting.",
  },
  {
    id: "tanpopoiro",
    name: "Tanpopoiro",
    meaning: "Dandelion yellow",
    group: "minori",
    hex: "#ffd900",
    summary: "The bright yellow of a dandelion in the sun.",
    usage: "Search matches and highlighted text.",
  },
  {
    id: "yamabukiiro",
    name: "Yamabukiiro",
    meaning: "Kerria gold",
    group: "minori",
    hex: "#f8b500",
    summary: "The golden yellow of kerria flowers.",
    usage: "Pending states, stars and ratings; class and type names in syntax highlighting.",
  },
  {
    id: "oudoiro",
    name: "Oudoiro",
    meaning: "Yellow ochre",
    group: "minori",
    hex: "#c39143",
    summary: "The earthy yellow of ochre clay.",
    usage: "Secondary accents, annotations and decorators.",
  },
  {
    id: "kitsuneiro",
    name: "Kitsuneiro",
    meaning: "Fox brown",
    group: "minori",
    hex: "#c38743",
    summary: "The golden brown of a fox's coat.",
    usage: "Muted warm accents and attributes in syntax highlighting.",
  },
  // Komorebi
  {
    id: "ruriiro",
    name: "Ruriiro",
    meaning: "Lapis lazuli",
    group: "komorebi",
    hex: "#1e50a2",
    summary: "The precious blue of lapis lazuli, one of the seven treasures of Buddhism.",
    usage: "Primary buttons and links in bright designs.",
  },
  {
    id: "matchairo",
    name: "Matchairo",
    meaning: "Matcha green",
    group: "komorebi",
    hex: "#c5c56a",
    summary: "The soft green of whisked matcha tea.",
    usage: "Secondary success states and tags.",
  },
  {
    id: "edomurasaki",
    name: "Edomurasaki",
    meaning: "Edo purple",
    group: "komorebi",
    hex: "#745399",
    summary: "The blue-leaning purple loved by the townspeople of Edo.",
    usage: "Keywords in syntax highlighting and special badges.",
  },
  {
    id: "asagiiro",
    name: "Asagiiro",
    meaning: "Pale green onion",
    group: "komorebi",
    hex: "#00a3af",
    summary: "A clear teal named after young green onion leaves.",
    usage: "Primary accent: links, focus rings and functions in syntax highlighting.",
  },
  {
    id: "wakakusairo",
    name: "Wakakusairo",
    meaning: "Young grass",
    group: "komorebi",
    hex: "#c3d825",
    summary: "The fresh yellow-green of early spring grass.",
    usage: "Success states, added lines in diffs and strings in syntax highlighting.",
  },
  {
    id: "uguisuiro",
    name: "Uguisuiro",
    meaning: "Bush warbler green",
    group: "komorebi",
    hex: "#928c36",
    summary: "The olive green of the bush warbler's feathers.",
    usage: "Muted success states and secondary icons.",
  },
  {
    id: "fukamidori",
    name: "Fukamidori",
    meaning: "Deep green",
    group: "komorebi",
    hex: "#00552e",
    summary: "The deep green of a dense forest.",
    usage: "Success backgrounds and badges; strong text in bright designs.",
  },
  {
    id: "sumireiro",
    name: "Sumireiro",
    meaning: "Violet",
    group: "komorebi",
    hex: "#7058a3",
    summary: "The blue-violet of wild violets.",
    usage: "Visited links, tags and variables in syntax highlighting.",
  },
] as const satisfies readonly WanoiroColor[];

export type WanoiroId = (typeof COLORS)[number]["id"];

/** Hex lookup by id (e.g. `PALETTE.aiiro` -> `"#165e83"`) */
export const PALETTE = Object.fromEntries(COLORS.map((c) => [c.id, c.hex])) as {
  readonly [K in WanoiroId]: Extract<(typeof COLORS)[number], { id: K }>["hex"];
};

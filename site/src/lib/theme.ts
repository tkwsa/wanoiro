/** CSS custom property suffix of a theme token, such as `on-accent` for `onAccent` */
export function tokenProperty(token: string): string {
  return token.replace(/[A-Z]/g, function (c) {
    return `-${c.toLowerCase()}`;
  });
}

/** A highlighted token: a class from the theme's syntax tokens (or none for plain text) and its text */
type CodeToken = readonly [cls: "c" | "k" | "f" | "t" | "n" | "s" | "", text: string];
type CodeLine = { readonly tokens: readonly CodeToken[]; readonly selected?: boolean };

/** A short code sample for a theme's preview, with one selected line */
export function codeOf(themeId: string): readonly CodeLine[] {
  return [
    { tokens: [["c", "// Blend a color into the base"]] },
    {
      tokens: [
        ["k", "export function"],
        ["", " "],
        ["f", "mix"],
        ["", "(base: "],
        ["t", "Color"],
        ["", ", amount = "],
        ["n", "0.25"],
        ["", ") {"],
      ],
    },
    {
      tokens: [
        ["", "  "],
        ["k", "const"],
        ["", " name = "],
        ["s", `"${themeId}"`],
        ["", ";"],
      ],
      selected: true,
    },
    {
      tokens: [
        ["", "  "],
        ["k", "return"],
        ["", " "],
        ["f", "blend"],
        ["", "(base, amount);"],
      ],
    },
    { tokens: [["", "}"]] },
  ];
}

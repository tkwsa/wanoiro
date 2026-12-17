import { WANOIRO_HEX } from "wanoiro";
import pkg from "../../../package.json";
import type { Format } from "./usage-format";

/** Minor version the CDN links pin to, such as `0.3` */
const PINNED = pkg.version.split(".").slice(0, 2).join(".");

/** Formats installed from the npm package */
export const NPM_FORMATS: readonly Format[] = [
  {
    id: "usage-css",
    title: "CSS custom properties",
    install: [
      { code: "npm install wanoiro" },
      ", or without a bundler load ",
      { code: `https://cdn.jsdelivr.net/npm/wanoiro@${PINNED}/dist/wanoiro.css` },
      ".",
    ],
    samples: [
      `@import "wanoiro/css";

.button {
  background: var(--wanoiro-shuiro);
  color: var(--wanoiro-shikkoku);
}`,
      `<html data-wanoiro-theme="sumi">`,
      `body {
  background: var(--wanoiro-background);
  color: var(--wanoiro-foreground);
}`,
    ],
  },
  {
    id: "usage-scss",
    title: "SCSS",
    install: [
      { code: "npm install wanoiro" },
      ". With the Sass compiler alone, write ",
      { code: '@use "pkg:wanoiro/scss"' },
      " and pass ",
      { code: "--pkg-importer=node" },
      ".",
    ],
    samples: [
      `@use "sass:map";
@use "wanoiro/scss" as *;

.link { color: $wanoiro-asagiiro; }
.panel { background: map.get($wanoiro-theme-sumi, "surface"); }`,
    ],
  },
  {
    id: "usage-js",
    title: "JavaScript / TypeScript",
    install: [{ code: "npm install wanoiro" }, ". ESM only, with type definitions."],
    samples: [
      `import { WANOIRO_HEX, WANOIRO_THEMES } from "wanoiro";

WANOIRO_HEX.aiiro; // "${WANOIRO_HEX.aiiro}"

// Themes map tokens to color ids; look up the hex in WANOIRO_HEX.
const sumi = WANOIRO_THEMES.find((theme) => theme.id === "sumi");
sumi && WANOIRO_HEX[sumi.colors.accent]; // "${WANOIRO_HEX.shuiro}"`,
    ],
  },
  {
    id: "usage-json",
    title: "JSON",
    install: [
      { code: "npm install wanoiro" },
      ". Import attributes need Node.js 18.20 or 20.10 and later.",
    ],
    samples: [
      `import colors from "wanoiro/json" with { type: "json" };
import themes from "wanoiro/json/themes" with { type: "json" };`,
    ],
  },
  {
    id: "usage-tailwind",
    title: "Tailwind CSS",
    install: [
      "Requires Tailwind CSS v4. ",
      { code: "npm install wanoiro" },
      ", then import it after Tailwind CSS.",
    ],
    samples: [
      `@import "tailwindcss";
@import "wanoiro/tailwind";`,
      `<html data-wanoiro-theme="sumi">
  <body class="bg-background text-foreground">
    <button class="bg-accent text-on-accent">Save</button>
  </body>
</html>`,
    ],
  },
];

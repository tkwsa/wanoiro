import { cp, mkdir, readFile, rm, writeFile } from "node:fs/promises";
import {
  WANOIRO_COLORS,
  WANOIRO_HEX,
  WANOIRO_PALETTES,
  type WanoiroColor,
  type WanoiroPalette,
} from "../src/index.ts";

const OUT_DIR = new URL("../dist/", import.meta.url);
/** Static site (the color reference page), deployed separately from the npm package */
const SITE_DIR = new URL("../site/", import.meta.url);
const PREFIX = "wanoiro";
const colorsByPalette = Map.groupBy(WANOIRO_COLORS, (c): WanoiroColor["palette"] => c.palette);

/** Fail the build on malformed data, since ids and hex values are embedded unescaped. */
const validate = (colors: readonly WanoiroColor[]): void => {
  const errors = colors.flatMap((c) => [
    ...(/^[a-z]+$/.test(c.id) ? [] : [`invalid id: ${c.id}`]),
    ...(/^#[0-9a-f]{6}$/.test(c.hex) ? [] : [`invalid hex for ${c.id}: ${c.hex}`]),
    ...(c.meaning.includes("*/") ? [`meaning of ${c.id} must not contain "*/"`] : []),
  ]);
  for (const key of ["id", "hex"] as const) {
    const values = colors.map((c) => c[key]);
    const dups = values.filter((v, i) => values.indexOf(v) !== i);
    if (dups.length > 0) errors.push(`duplicate ${key}: ${[...new Set(dups)].join(", ")}`);
  }
  if (errors.length > 0) throw new Error(`Invalid palette data:\n${errors.join("\n")}`);
};
validate(WANOIRO_COLORS);

const toCss = (colors: readonly WanoiroColor[]): string =>
  [
    ":root {",
    ...colors.map((c) => `  --${PREFIX}-${c.id}: ${c.hex}; /* ${c.meaning} */`),
    "}",
    "",
  ].join("\n");

const toScss = (colors: readonly WanoiroColor[]): string =>
  [
    ...colors.map((c) => `$${PREFIX}-${c.id}: ${c.hex}; // ${c.meaning}`),
    "",
    `$${PREFIX}-colors: (`,
    ...colors.map((c) => `  "${c.id}": $${PREFIX}-${c.id},`),
    ");",
    "",
  ].join("\n");

const toJson = (colors: readonly WanoiroColor[]): string => `${JSON.stringify(colors, null, 2)}\n`;

const rgbOf = (hex: string): readonly [number, number, number] => [
  Number.parseInt(hex.slice(1, 3), 16),
  Number.parseInt(hex.slice(3, 5), 16),
  Number.parseInt(hex.slice(5, 7), 16),
];

/** Readable text color on the given background (WCAG relative luminance) */
const textColorFor = (hex: string): string => {
  const linear = (v: number): number => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  const [r, g, b] = rgbOf(hex);
  const luminance = 0.2126 * linear(r) + 0.7152 * linear(g) + 0.0722 * linear(b);
  return luminance > 0.179 ? "#1a1a1a" : "#ffffff";
};

const escapeHtml = (s: string): string =>
  s
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");

/** Number of brush mask variants; swatches cycle through them so no two neighbors look alike */
const BRUSH_VARIANTS = 6;

/**
 * An SVG mask that turns a rectangle into a brush mark: rough edges (displacement) and
 * dry-brush streaks where the paint runs out (thresholded noise stretched along the stroke).
 */
const BRUSH_SHAPES = {
  /** A card-sized stroke: solid start, dry streaky end */
  stroke: {
    width: 400,
    body: "<rect x='14' y='18' width='372' height='164' rx='30' fill='#000' mask='url(#m)'/>",
    core: "<linearGradient id='g'><stop offset='0' stop-color='#fff' stop-opacity='0'/><stop offset='.05' stop-color='#fff'/><stop offset='.72' stop-color='#fff'/><stop offset='.98' stop-color='#fff' stop-opacity='0'/></linearGradient>",
  },
  /** A long stroke over many colors: rough edges only, so the first and last colors stay visible */
  bar: {
    width: 2400,
    body: "<rect x='8' y='14' width='2384' height='172' rx='40' fill='#000' mask='url(#m)'/>",
    core: "<linearGradient id='g'><stop offset='0' stop-color='#fff' stop-opacity='.6'/><stop offset='.006' stop-color='#fff'/><stop offset='.994' stop-color='#fff'/><stop offset='1' stop-color='#fff' stop-opacity='.6'/></linearGradient>",
  },
  /** A round dab of paint */
  dab: {
    width: 400,
    body: "<ellipse cx='200' cy='100' rx='182' ry='86' fill='#000' mask='url(#m)'/>",
    core: "<radialGradient id='g'><stop offset='.62' stop-color='#fff'/><stop offset='1' stop-color='#fff' stop-opacity='0'/></radialGradient>",
  },
} as const;

const brushMask = (shape: keyof typeof BRUSH_SHAPES, seed: number): string => {
  const { width, body, core } = BRUSH_SHAPES[shape];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} 200' preserveAspectRatio='none'><defs>${core}<filter id='r' x='-10%' y='-10%' width='120%' height='120%'><feTurbulence type='fractalNoise' baseFrequency='0.014 0.07' numOctaves='3' seed='${seed}'/><feDisplacementMap in='SourceGraphic' scale='22' xChannelSelector='R' yChannelSelector='G'/></filter><filter id='s' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.006 0.32' numOctaves='2' seed='${seed + 50}'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 9 0 0 0 -4.1'/></filter><mask id='m'><rect width='${width}' height='200' fill='url(#g)'/><rect width='${width}' height='200' filter='url(#s)'/></mask></defs><g filter='url(#r)'>${body}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

const brushCss = (): string =>
  Array.from({ length: BRUSH_VARIANTS }, (_, i) =>
    [
      `.strip .b${i}{--mask:${brushMask("stroke", i + 1)}}`,
      `.dot.b${i}{--mask:${brushMask("dab", i + 11)}}`,
    ].join("\n"),
  ).join("\n");

const brushClass = (index: number): string => `b${index % BRUSH_VARIANTS}`;

const colorEntry = (c: WanoiroColor, index: number): string => `
      <article class="entry" id="${c.id}">
        <button class="dot ${brushClass(index)}" style="--c:${c.hex}" data-copy="${c.hex}" aria-label="Copy ${c.id} ${c.hex}"></button>
        <div>
          <h3><code>${c.id}</code> <span class="mean">${escapeHtml(c.meaning)}</span></h3>
          <p class="codes"><span>${c.hex}</span><span>rgb(${rgbOf(c.hex).join(", ")})</span></p>
          <p class="sum">${escapeHtml(c.summary)}</p>
          <p>${escapeHtml(c.usage)}</p>
        </div>
      </article>`;

const paletteSection = (p: WanoiroPalette, colors: readonly WanoiroColor[]): string => `
    <section class="group" id="${p.id}">
      <h2>${escapeHtml(p.name)} <span class="mean">${escapeHtml(p.meaning)}</span></h2>
      <div class="strip">${colors
        .map(
          (c, i) =>
            `<button class="${brushClass(i)}" style="--c:${c.hex};color:${textColorFor(c.hex)}" data-copy="${c.hex}" aria-label="Copy ${c.id} ${c.hex}"><span>${c.id}</span><span>${c.hex}</span></button>`,
        )
        .join("")}</div>
      <p class="lead">${escapeHtml(p.description)}</p>
      ${colors.map((c, i) => colorEntry(c, i)).join("")}
    </section>`;

const toSiteHtml = (version: string): string => `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>wanoiro</title>
<link rel="icon" type="image/png" sizes="32x32" href="favicon-32.png">
<link rel="icon" type="image/png" sizes="192x192" href="icon-192.png">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Rubik:wght@400;500;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
/*
  VOICE: calm documentation, like a design system reference
  IDEA: a dye-house swatch book, each palette a page of dyed cloth
  PICTURE: full-width strip of every color, then one strip per palette
  COLOUR and TYPE: paper white or ink night, the palette itself is the only colour; Rubik + JetBrains Mono
  LAYOUT: top bar, title and intro, overview strip, palette sections with entries, usage, footer
*/
:root{color-scheme:light dark;--bg:light-dark(#fbfaf7,#23272b);--panel:light-dark(#f1efe9,#2b3035);--ink:light-dark(#2a2a2a,#e8e6e1);--mute:light-dark(#6b6a66,#a6a39c);--line:light-dark(#e2dfd7,#3a4046);--accent:light-dark(${WANOIRO_HEX.aiiro},#5fb8c4)}
:root[data-theme=light]{color-scheme:light}:root[data-theme=dark]{color-scheme:dark}
*{box-sizing:border-box;min-width:0}
body{margin:0;background:var(--bg);color:var(--ink);font:16px/1.6 Rubik,system-ui,sans-serif;overflow-x:clip}
code,.codes{font-family:"JetBrains Mono",ui-monospace,monospace}
a{color:var(--accent)}
header{display:flex;align-items:center;gap:12px;padding:16px max(5vw,16px);border-bottom:1px solid var(--line)}
.logo{width:32px;height:32px;display:block}
header b{font-size:18px;font-weight:700;letter-spacing:.02em}
header nav{margin-left:auto;display:flex;gap:16px;flex-wrap:wrap;font-size:14px}
header nav a{color:var(--mute);text-decoration:none}header nav a:hover{color:var(--ink)}
main{max-width:960px;margin:0 auto;padding:clamp(28px,5vw,64px) max(5vw,16px)}
h1{font-size:clamp(32px,5vw,48px);line-height:1.05;margin:0 0 16px;font-weight:700;text-wrap:balance}
h2{font-size:28px;margin:0 0 16px;font-weight:700;display:flex;gap:12px;flex-wrap:wrap;align-items:baseline}
h2 .mean{font-size:17px}
h3{font-size:17px;margin:0;font-weight:500;display:flex;gap:10px;flex-wrap:wrap;align-items:baseline}
h3 code{font-size:16px;font-weight:500}
.intro{font-size:17px;max-width:68ch}
.note{border-left:4px solid var(--accent);background:var(--panel);padding:12px 16px;border-radius:0 6px 6px 0;margin:24px 0;font-size:15px}
.overview{display:grid;grid-template-columns:repeat(${WANOIRO_COLORS.length},minmax(0,1fr));height:104px;overflow:hidden;margin:32px 0 8px;--mask:${brushMask("bar", 42)}}
.overview,.strip button::before,.dot::before{-webkit-mask:var(--mask) 0 0/100% 100% no-repeat;mask:var(--mask) 0 0/100% 100% no-repeat}
.strip button,.dot{position:relative;isolation:isolate;background:none}
.strip button::before,.dot::before{content:"";position:absolute;inset:0;z-index:-1;background:var(--c)}
.overview button{border:0;padding:0;cursor:pointer;transition:transform .2s}
.overview button:hover,.overview button:focus-visible{transform:scaleY(1.08)}
.legend{display:flex;gap:6px 20px;flex-wrap:wrap;font-size:14px;color:var(--mute);margin-bottom:48px}
.legend a{color:inherit}
.group{padding-top:40px;border-top:1px solid var(--line);margin-top:40px}
.strip{display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:6px;margin-bottom:20px}
.strip button{border:0;min-height:120px;padding:16px 20px 22px 24px;display:flex;flex-direction:column;justify-content:flex-end;align-items:flex-start;text-align:left;font:500 14px/1.4 "JetBrains Mono",monospace;cursor:pointer}
.strip button span+span{opacity:.8;font-weight:400;font-size:13px}
.lead{max-width:68ch;color:var(--mute);margin:0 0 24px}
.entry{display:grid;grid-template-columns:52px minmax(0,1fr);gap:16px;padding:16px 0;border-bottom:1px solid var(--line)}
.entry:last-child{border-bottom:0}
.dot{width:52px;height:48px;border:0;cursor:pointer;padding:0}
.mean{color:var(--mute);font-size:15px;font-weight:400}
.codes{display:flex;gap:16px;flex-wrap:wrap;font-size:13px;color:var(--mute);margin:2px 0 6px}
.entry p{margin:0 0 4px;max-width:68ch}
.sum{font-weight:500}
pre{background:var(--panel);border-radius:6px;padding:16px;overflow-x:auto;font:14px/1.6 "JetBrains Mono",monospace;margin:0 0 16px}
.usage h3{margin:24px 0 8px}
button:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
footer{max-width:960px;margin:0 auto;padding:24px max(5vw,16px) 48px;color:var(--mute);font-size:14px;border-top:1px solid var(--line)}
#toast{position:fixed;left:50%;bottom:24px;transform:translateX(-50%);background:var(--ink);color:var(--bg);padding:8px 16px;border-radius:6px;font-size:14px;opacity:0;transition:opacity .2s;pointer-events:none}
#toast.on{opacity:1}
@media(max-width:600px){.overview{grid-template-columns:repeat(${Math.ceil(WANOIRO_COLORS.length / 2)},minmax(0,1fr));height:120px}.strip{grid-template-columns:repeat(2,minmax(0,1fr))}header nav{display:none}}
@media(prefers-reduced-motion:reduce){*{transition:none!important}}
${brushCss()}
</style>
</head>
<body>
<header>
  <img class="logo" src="icon-192.png" width="32" height="32" alt="">
  <b>wanoiro</b>
  <nav>${WANOIRO_PALETTES.map((p) => `<a href="#${p.id}">${escapeHtml(p.name)}</a>`).join("")}<a href="#usage">Usage</a></nav>
</header>
<main>
  <h1>Colors and Palettes</h1>
  <p class="intro">wanoiro is a palette of ${WANOIRO_COLORS.length} traditional Japanese colors, from the lacquer black of urushi ware to the vermilion of shrine gates. The colors are grouped into ${WANOIRO_PALETTES.length} palettes by role, each named after a scene from Japanese nature, so they work together in UI design, syntax highlighting and illustration.</p>
  <p class="note"><strong>This is a living document.</strong> wanoiro is in an early stage (version ${version}). Color values and usage guidelines may change before 1.0.</p>
  <p class="intro">Each color is named by its romanized traditional name, such as <code>aiiro</code> for indigo. The usage notes are recommendations, not rules. Click any swatch to copy its hex value.</p>
  <div class="overview">${WANOIRO_COLORS.map(
    (c) =>
      `<button style="background:${c.hex}" data-copy="${c.hex}" aria-label="Copy ${c.id} ${c.hex}" title="${c.id} ${c.hex}"></button>`,
  ).join("")}</div>
  <p class="legend">${WANOIRO_PALETTES.map(
    (p) =>
      `<a href="#${p.id}">${escapeHtml(p.name)}: ${colorsByPalette.get(p.id)?.length ?? 0} colors</a>`,
  ).join("")}</p>
  ${WANOIRO_PALETTES.map((p) => paletteSection(p, colorsByPalette.get(p.id) ?? [])).join("")}
  <section class="group usage" id="usage">
    <h2>Usage</h2>
    <p class="lead">Every format is generated from a single source, so the values are always the same.</p>
    <h3>CSS custom properties</h3>
    <pre><code>@import "wanoiro/css";

.button {
  background: var(--wanoiro-shuiro);
  color: var(--wanoiro-shikkoku);
}</code></pre>
    <h3>SCSS</h3>
    <pre><code>@use "wanoiro/scss" as *;

.link { color: $wanoiro-asagiiro; }</code></pre>
    <h3>JavaScript / TypeScript</h3>
    <pre><code>import { WANOIRO_COLORS, WANOIRO_HEX, WANOIRO_PALETTES } from "wanoiro";

WANOIRO_HEX.aiiro; // "${WANOIRO_HEX.aiiro}"</code></pre>
  </section>
</main>
<footer>wanoiro v${version}. Released under the MIT License.</footer>
<div id="toast" role="status" aria-live="polite"></div>
<script>
{
  const toast = document.getElementById("toast");
  let timer = 0;
  const show = (text) => {
    toast.textContent = text;
    toast.classList.add("on");
    clearTimeout(timer);
    timer = setTimeout(() => toast.classList.remove("on"), 1400);
  };
  document.addEventListener("click", async (e) => {
    const el = e.target.closest("[data-copy]");
    if (!el) return;
    const value = el.dataset.copy;
    try {
      await navigator.clipboard.writeText(value);
      show("Copied " + value);
    } catch {
      show(value);
    }
  });
}
</script>
</body>
</html>
`;

const pkg: { version: string } = JSON.parse(
  await readFile(new URL("../package.json", import.meta.url), "utf8"),
);

await Promise.all([OUT_DIR, SITE_DIR].map((dir) => rm(dir, { recursive: true, force: true })));
await Promise.all([OUT_DIR, SITE_DIR].map((dir) => mkdir(dir, { recursive: true })));
await Promise.all([
  writeFile(new URL(`${PREFIX}.css`, OUT_DIR), toCss(WANOIRO_COLORS)),
  writeFile(new URL(`_${PREFIX}.scss`, OUT_DIR), toScss(WANOIRO_COLORS)),
  writeFile(new URL(`${PREFIX}.json`, OUT_DIR), toJson(WANOIRO_COLORS)),
  writeFile(new URL("index.html", SITE_DIR), toSiteHtml(pkg.version)),
  cp(new URL("../assets/", import.meta.url), SITE_DIR, { recursive: true }),
]);
console.log(`Generated ${WANOIRO_COLORS.length} colors into dist/ and site/`);

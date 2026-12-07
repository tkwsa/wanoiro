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

type BrushShape = keyof typeof BRUSH_SHAPES;

const brushMask = (shape: BrushShape, seed: number): string => {
  const { width, body, core } = BRUSH_SHAPES[shape];
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${width} 200' preserveAspectRatio='none'><defs>${core}<filter id='r' x='-10%' y='-10%' width='120%' height='120%'><feTurbulence type='fractalNoise' baseFrequency='0.014 0.07' numOctaves='3' seed='${seed}'/><feDisplacementMap in='SourceGraphic' scale='22' xChannelSelector='R' yChannelSelector='G'/></filter><filter id='s' x='0' y='0' width='100%' height='100%'><feTurbulence type='fractalNoise' baseFrequency='0.006 0.32' numOctaves='2' seed='${seed + 50}'/><feColorMatrix values='0 0 0 0 1 0 0 0 0 1 0 0 0 0 1 9 0 0 0 -4.1'/></filter><mask id='m'><rect width='${width}' height='200' fill='url(#g)'/><rect width='${width}' height='200' filter='url(#s)'/></mask></defs><g filter='url(#r)'>${body}</g></svg>`;
  return `url("data:image/svg+xml,${encodeURIComponent(svg)}")`;
};

/**
 * Brush masks as custom properties on :root, so each data URI is emitted once and components
 * pick one with `var(--brush-*)` instead of sharing selectors across component boundaries
 */
export const brushTokens = (): string => {
  const tokens = [`--brush-bar:${brushMask("bar", 42)}`];
  for (let i = 0; i < BRUSH_VARIANTS; i++) {
    tokens.push(`--brush-stroke-${i}:${brushMask("stroke", i + 1)}`);
    tokens.push(`--brush-dab-${i}:${brushMask("dab", i + 11)}`);
  }
  return `:root{${tokens.join(";")}}`;
};

/** The mask for the swatch at the given position; neighbors get different variants */
export const brushVar = (shape: Exclude<BrushShape, "bar">, index: number): string =>
  `var(--brush-${shape}-${index % BRUSH_VARIANTS})`;

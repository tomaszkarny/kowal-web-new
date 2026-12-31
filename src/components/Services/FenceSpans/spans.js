// One span of a fence in three styles, all of the same height

export const WIDTH = 360
export const HEIGHT = 150
const TOP = 36
const BOTTOM = 136
const RING = 11

const range = (count, start, step) =>
  Array.from({ length: count }, (_, index) => start + index * step)

const rail = y => `M0 ${y}H${WIDTH}`

const spearhead = x =>
  `M${x} ${TOP - 28}C${x + 1} ${TOP - 18} ${x + 6} ${TOP - 16} ${x + 6} ${TOP - 11}C${x + 6} ${TOP - 7} ${x + 2} ${TOP - 6} ${x} ${TOP}C${x - 2} ${TOP - 6} ${x - 6} ${TOP - 7} ${x - 6} ${TOP - 11}C${x - 6} ${TOP - 16} ${x - 1} ${TOP - 18} ${x} ${TOP - 28}Z`

const ring = x =>
  `M${x} ${TOP + 2 * RING}a${RING} ${RING} 0 1 1 0.01 0Z`

/** Leaf growing from (x, y), `turn` in degrees from straight up */
const leaf = (x, y, turn, size = 20) => {
  const angle = (turn * Math.PI) / 180
  const at = (along, side) => {
    const px = x + size * (along * Math.sin(angle) + side * Math.cos(angle))
    const py = y - size * (along * Math.cos(angle) - side * Math.sin(angle))
    return `${px.toFixed(1)} ${py.toFixed(1)}`
  }
  return `M${at(0, 0)}C${at(0.25, 0.34)} ${at(0.7, 0.26)} ${at(1, 0)}C${at(0.7, -0.26)} ${at(0.25, -0.34)} ${at(0, 0)}Z`
}

const classicBars = range(10, 27, 34)

const classic = {
  rails: [rail(TOP), rail(TOP + 2 * RING), rail(BOTTOM - 8)],
  bars: classicBars.map(x => ({ x, d: `M${x} ${BOTTOM}V${TOP}` })),
  shapes: classicBars.map(x => ({ x, d: spearhead(x) })),
  rings: range(11, 10, 34).map(x => ({ x, d: ring(x) })),
}

// Bars in pairs: a narrow gap, then a wide one
const modern = {
  rails: [rail(TOP - 14), rail(BOTTOM - 8)],
  bars: range(12, 9, 31)
    .flatMap(x => [x, x + 11])
    .filter(x => x < WIDTH)
    .map(x => ({ x, d: `M${x} ${BOTTOM - 8}V${TOP - 14}` })),
  shapes: [],
  rings: [],
}

// Pairs of S-scrolls, with leaves on top of the bars between them
const SCROLL =
  'M13.7 115.7C13.8 114.5 13.5 113.3 13.0 112.3C12.4 111.2 11.4 110.3 10.3 109.8C9.1 109.2 7.8 109.0 6.5 109.1C5.1 109.3 3.8 109.9 2.7 110.7C1.6 111.7 0.8 112.9 0.4 114.3C-0.1 115.8 -0.1 117.5 0.3 119.0C0.8 120.7 1.7 122.2 3.0 123.4C4.4 124.7 6.2 125.5 8.1 125.8C10.3 126.2 12.6 125.9 14.6 125.1C17.1 124.1 19.2 122.2 20.8 120.0C22.9 117.1 23.9 113.5 24.0 109.9C24.4 102.6 21.3 95.5 17.6 89.1C11.3 78.0 2.0 67.6 1.5 54.8C1.4 51.3 2.1 47.7 3.8 44.7C5.1 42.4 7.0 40.6 9.2 39.4C11.1 38.4 13.3 37.9 15.4 38.0C17.3 38.2 19.1 38.9 20.6 40.0C21.9 41.0 22.9 42.4 23.4 44.0C23.9 45.4 24.0 47.0 23.7 48.4C23.3 49.8 22.6 51.0 21.6 52.0C20.6 52.9 19.4 53.5 18.1 53.7C17.0 53.9 15.8 53.7 14.7 53.3C13.7 52.8 12.8 52.1 12.1 51.2C11.5 50.3 11.1 49.2 11.1 48.1C11.1 47.1 11.4 46.0 11.9 45.2C12.4 44.3 13.1 43.7 14.0 43.2C14.3 43.1 14.7 43.0 15.0 42.9'
const PITCH = 72
const scrollPairs = range(5, PITCH / 2, PITCH)
const leafyBars = range(4, PITCH, PITCH)

const decorative = {
  rails: [rail(TOP), rail(BOTTOM - 8)],
  bars: [
    ...leafyBars.map(x => ({ x, d: `M${x} ${BOTTOM}V${TOP}` })),
    ...scrollPairs.flatMap(x =>
      [1, -1].map(side => ({
        x,
        d: SCROLL,
        transform: `matrix(${side} 0 0 1 ${x} 0)`,
      }))
    ),
  ],
  shapes: leafyBars.flatMap(x => [
    { x, d: leaf(x, TOP - 2, 0, 30) },
    { x, d: leaf(x, TOP - 2, 58, 20) },
    { x, d: leaf(x, TOP - 2, -58, 20) },
  ]),
  rings: [],
}

export const SPANS = { classic, modern, decorative }

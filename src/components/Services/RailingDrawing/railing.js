// Stairs with a railing. All numbers are centimetres, so the drawing is to scale.

const RUN = 26
const RISE = 17.5
const STEPS = 6
const BAR = 1.5
const PITCH = 13

export const RAILING_HEIGHT = 110
export const GAP = PITCH - BAR

// Room for the dimensions: height on the left, gap above the upper landing
const LEFT = 46
const TOP = 42

const LOWER_LANDING = 62
const UPPER_LANDING = 92

const FLOOR = TOP + RAILING_HEIGHT + STEPS * RISE
const STAIRS_START = LEFT + LOWER_LANDING
const STAIRS_END = STAIRS_START + (STEPS - 1) * RUN
const LANDING = FLOOR - STEPS * RISE

export const WIDTH = STAIRS_END + UPPER_LANDING
export const HEIGHT = FLOOR + 3

export const RAIL_START = LEFT + 9
export const LOWER_RAIL_Y = FLOOR - RAILING_HEIGHT
export const UPPER_RAIL_Y = LANDING - RAILING_HEIGHT
export const FLOOR_Y = FLOOR

const treadAt = x => {
  if (x < STAIRS_START) return FLOOR
  const step = Math.min(Math.floor((x - STAIRS_START) / RUN) + 1, STEPS)
  return FLOOR - step * RISE
}

// The handrail runs level with the edges of the steps
const SLOPE_START = STAIRS_START - RUN
const handrailAt = x => {
  const share = (x - SLOPE_START) / (STAIRS_END - SLOPE_START)
  return LOWER_RAIL_Y - Math.min(Math.max(share, 0), 1) * STEPS * RISE
}

export const stairs = `M${LEFT} ${FLOOR}H${STAIRS_START}${Array.from(
  { length: STEPS },
  (_, step) =>
    `V${FLOOR - (step + 1) * RISE}${step < STEPS - 1 ? `h${RUN}` : ''}`
).join('')}H${WIDTH}`

/** Forged scroll at the lower end, then the handrail up to the landing */
const SCROLL_RADIUS = 8
const scroll = Array.from({ length: 41 }, (_, i) => {
  const turn = i / 40
  const angle = (-1.5 + 1.5 * turn) * 2 * Math.PI - Math.PI / 2
  const radius = 1.5 + (SCROLL_RADIUS - 1.5) * turn
  const x = RAIL_START + radius * Math.cos(angle)
  const y = LOWER_RAIL_Y + SCROLL_RADIUS + radius * Math.sin(angle)
  return `${x.toFixed(1)} ${y.toFixed(1)}`
}).join('L')

export const handrail = `M${scroll}H${SLOPE_START}L${STAIRS_END} ${UPPER_RAIL_Y}H${WIDTH}`

export const balusters = Array.from(
  { length: Math.floor((WIDTH - STAIRS_START + 2 * PITCH) / PITCH) },
  (_, index) => {
    const x = STAIRS_START - 2 * PITCH + PITCH / 2 + index * PITCH
    return { x, bottom: treadAt(x), top: handrailAt(x) }
  }
)

/** Two neighbouring bars on the upper landing, between which the gap is shown */
export const gapBar = balusters[balusters.length - 5]

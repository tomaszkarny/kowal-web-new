// Fence on a slope, seen from the front: three panels between four posts
export const WIDTH = 240
export const HEIGHT = 106

const POSTS = [14, 84, 154, 224]
const PANEL_HEIGHT = 40
const CLEARANCE = 7
const BAR_SPACING = 10

const groundAt = x => 102 - (x - 6) * 0.2

const spans = POSTS.slice(1).map((end, index) => [POSTS[index], end])

const barsOf = ([start, end]) =>
  Array.from(
    { length: (end - start) / BAR_SPACING - 1 },
    (_, index) => start + (index + 1) * BAR_SPACING
  )

/** Where the bottom of a panel runs, for each way of following the slope */
const BOTTOM_AT = {
  stepped:
    ([, end]) =>
    () =>
      groundAt(end) - CLEARANCE,
  parallel: () => x => groundAt(x) - CLEARANCE,
}

export const ground = `M6 ${groundAt(6)}L234 ${groundAt(234)}`

/**
 * @param {'stepped'|'parallel'} type
 * @returns {{ posts: string, rails: string, bars: string }} SVG paths
 */
export const getFence = type => {
  const panels = spans.map(span => ({
    span,
    bottomAt: BOTTOM_AT[type](span),
  }))

  const topAt = x =>
    Math.min(
      ...panels
        .filter(({ span }) => span.includes(x))
        .map(({ bottomAt }) => bottomAt(x) - PANEL_HEIGHT)
    )

  return {
    posts: POSTS.map(x => `M${x} ${groundAt(x)}V${topAt(x) - 8}`).join(''),
    rails: panels
      .flatMap(({ span: [start, end], bottomAt }) =>
        [0, PANEL_HEIGHT].map(
          up => `M${start} ${bottomAt(start) - up}L${end} ${bottomAt(end) - up}`
        )
      )
      .join(''),
    bars: panels
      .flatMap(({ span, bottomAt }) =>
        barsOf(span).map(
          x => `M${x} ${bottomAt(x)}V${bottomAt(x) - PANEL_HEIGHT - 4}`
        )
      )
      .join(''),
  }
}

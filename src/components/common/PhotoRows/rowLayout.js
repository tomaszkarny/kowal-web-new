const GAP = 8

// The page on a computer and on a phone, with the row heights from the styles
const WIDE = { width: 1120, rowHeight: 240 }
const PHONE = { width: 350, rowHeight: 107 }

const sum = numbers => numbers.reduce((total, number) => total + number, 0)

/** Rows with the given numbers of photos */
const splitRows = (ratios, counts) => {
  let end = 0

  return counts.map(count => {
    end += count
    return ratios.slice(end - count, end)
  })
}

/** Rows the way the browser wraps them */
const wrapRows = (ratios, { width, rowHeight }) => {
  const rows = []
  let room = 0

  ratios.forEach(ratio => {
    const photoWidth = ratio * rowHeight
    if (photoWidth > room) {
      rows.push([])
      room = width
    }
    rows[rows.length - 1].push(ratio)
    room -= photoWidth + GAP
  })

  return rows
}

/** What part of its row each photo takes */
const getShares = rows =>
  rows.flatMap(row => row.map(ratio => ratio / sum(row)))

/**
 * Heights at which the photos of each row fill its whole width
 *
 * @param {number[]} ratios - Width to height of each photo
 * @param {number[]} counts - Number of photos in each row
 * @returns {string[]} One CSS length for every photo
 */
export const getRowHeights = (ratios, counts) =>
  splitRows(ratios, counts).flatMap(row => {
    const gaps = `${row.length - 1} * var(--gap)`
    // One pixel less, so that rounding never pushes a photo to the next row
    return row.map(() => `calc((100% - 1px - ${gaps}) / ${sum(row)})`)
  })

/**
 * How wide the photos are, for the browser to pick the right files. "auto"
 * does it for photos that load later, but the first ones load before the
 * browser knows the layout.
 *
 * @param {number[]} ratios - Width to height of each photo
 * @param {number[]} [counts] - Number of photos in each row on wide screens
 * @returns {string[]} The sizes attribute of every photo
 */
export const getSizes = (ratios, counts) => {
  const wide = getShares(
    counts ? splitRows(ratios, counts) : wrapRows(ratios, WIDE)
  )
  const phone = getShares(wrapRows(ratios, PHONE))

  return ratios.map((_, index) =>
    [
      'auto',
      `(min-width: 769px) ${Math.round(wide[index] * WIDE.width)}px`,
      // Phones with three pixels per CSS pixel do well with a photo for two
      `(min-resolution: 2.5dppx) ${Math.round(phone[index] * 63)}vw`,
      `${Math.round(phone[index] * 90)}vw`,
    ].join(', ')
  )
}

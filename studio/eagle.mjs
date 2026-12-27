import { execFileSync } from 'node:child_process'
import { n, path, group, xml, random } from './drawing.mjs'

// Keep the original aspect ratio. Start with the profile image's real edges
// and glyphs, separating the warm beak and eyes from the neutral feathers.
export function eagle(cx, top, scale) {
  const grid = JSON.parse(
    execFileSync('node_modules/.bin/asciify-engine', [
      'eagle.jpg',
      '--crop',
      '56,110,280,254',
      '-w',
      '127',
      '--cell-aspect',
      '1.28',
      '--color',
      '-f',
      'json',
    ]),
  )
  const {
    columns,
    rows,
    frames: [{ lines, colors }],
  } = grid
  const dx = (scale * 280) / columns,
    dy = (scale * 254) / rows
  const randomize = random(381)
  const glyphs = new Map(),
    back = new Map()
  function add(map, key, value) {
    map.set(key, (map.get(key) || '') + value)
  }
  const whites = ['#29212a', '#4f3a38', '#865c4b', '#b79576', '#dfcda9', '#fff0cf', '#fff9e9', '#fffef4']
  const ochre = ['#4a231a', '#9a3f15', '#ed5014', '#ff8b1d', '#ffad1b', '#ffd349', '#ffe589']
  const dark = '#100d11'
  for (let row = 0; row < rows; row++) {
    const y = 110 + ((row + 0.5) * 254) / rows
    const chars = new Map()
    const x0 = cx - (columns * dx) / 2,
      y0 = top + row * dy
    let first = columns,
      last = -1
    for (let col = 0; col < columns; col++) {
      const i = (row * columns + col) * 3
      const [r, g, b] = colors.slice(i, i + 3)
      const x = 56 + ((col + 0.5) * 280) / columns
      const px = x0 + col * dx
      const z = (r + g * 2 + b) / 4
      const eye = Math.abs(Math.abs(x - 196) - 30) < 13 && y > 149 && y < 174
      const bill =
        (Math.abs(x - 196) < 15 && y > 145 && y < 216) || (Math.abs(x - 196) < 37 && y > 174 && y < 196)
      const yellow = (eye || bill) && r - b > 38
      if (y < 116 || (z < 46 && (y < 270 || r < b || z < 15))) continue
      if (y < 265 && Math.abs(x - 196) > 94) continue
      first = Math.min(first, col)
      last = Math.max(last, col)
      let c = lines[row][col],
        color
      if (yellow) {
        if (eye) c = r + g > 260 ? '@' : 'x'
        color = ochre[Math.min(6, Math.max(0, Math.floor((r + g - 95) / 60)))]
        if (r + g > 325) {
          add(
            back,
            eye ? '#ee7708' : g > 169 ? '#f36d0a' : '#97370a',
            `M${n(px)} ${n(y0)}h${n(dx + 0.2)}v${n(dy + 0.2)}h-${n(dx + 0.2)}Z`,
          )
        }
      } else if (y > 260 && z < 83) {
        color = r > 76 ? '#ff8645' : r > 55 ? '#ba4d27' : '#693021'
        c = ' .:-=+xX##'[Math.min(9, Math.max(0, ~~((r - 18) / 8)))]
      } else {
        const light = Math.min(7, Math.max(0, Math.floor((z - 59) / 27)))
        color = whites[light]
        if (light > 2)
          add(
            back,
            light > 6 ? '#938577' : light > 4 ? '#554642' : '#322a2a',
            `M${n(px)} ${n(y0)}h${n(dx + 0.2)}v${n(dy + 0.2)}h-${n(dx + 0.2)}Z`,
          )
        if (c === '@') c = '@@WM#%@@#'[~~(randomize() * 9)]
      }
      const key = color + (eye ? ' eye' : '')
      if (!chars.has(key)) chars.set(key, { xs: [], str: '' })
      const block = chars.get(key)
      block.xs.push(n(px))
      block.str += c
    }
    if (last >= first) {
      const w = n((last - first + 2) * dx)
      add(back, dark, `M${n(x0 + (first - 0.5) * dx)} ${n(y0 - 1)}h${w}v${n(dy + 2)}h-${w}Z`)
    }
    for (const [color, { xs, str }] of chars)
      add(glyphs, color, `<text x="${xs.join(' ')}" y="${n(y0 + dy * 0.91)}">${xml(str)}</text>`)
  }
  return group(
    path(back.get(dark), dark) +
      [...back].map(([c, d]) => (c === dark ? '' : path(d, c))).join('') +
      [...glyphs]
        .map(([key, s]) =>
          group(s, `fill="${key.split(' ')[0]}"${key.endsWith(' eye') ? ' class="glint"' : ''}`),
        )
        .join(''),
    `font-family="'Courier New',monospace" font-size="${n(dx * 1.74)}" font-weight="bold" xml:space="preserve"`,
  )
}

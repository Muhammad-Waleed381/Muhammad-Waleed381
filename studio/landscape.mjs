import { path, group, times, random } from './drawing.mjs'

export function sky(seed, width, height, amount) {
  const rand = random(seed)
  return times(4, (j) =>
    group(
      path(
        times(amount, () => {
          const x = ~~(rand() * width),
            y = ~~(rand() * height),
            s = rand() > 0.9 ? 2 : 1
          return `M${x} ${y}h${s}v${s}h-${s}Z`
        }),
        j % 2 ? '#ffc996' : '#ffe3c7',
      ),
      `class="blink" style="animation-delay:-${1.7 * j}s" opacity=".6"`,
    ),
  )
}

export function peak(seed, coords, color, shade, detail = 0.32, forest = 0) {
  const rand = random(seed)
  const points = []
  function split(x, y, u, v) {
    if (u - x < 4) {
      points.push([~~x, ~~y])
      return
    }
    const k = 0.36 + 0.28 * rand()
    const midX = x + (u - x) * k,
      midY = y + (v - y) * k + (rand() - 0.5) * Math.pow(u - x, 0.81) * detail * 2
    split(x, y, midX, midY)
    split(midX, midY, u, v)
  }
  coords.slice(1).forEach((p, i) => split(...coords[i], ...p))
  points.push(coords.at(-1))
  const base = path('M' + points.join('L') + 'V700H0Z', color)
  if (forest) return base + pines(seed, points, forest, color)
  if (!shade) return base
  let facets = ''
  for (let i = 0; i < points.length - 4; i++) {
    const [x, y] = points[i],
      [u, v] = points[i + 3]
    if (v - y > 0) continue
    const j = 5 + rand() * 55
    facets += `M${x} ${y}L${u} ${v}l-${~~(j * 0.65)} ${~~(j * 0.6)}l-2 -2l-${~~(j * 0.55)} ${~~(j * 0.47)}Z`
  }
  return base + path(facets, shade, 'opacity=".53"')
}

function pines(seed, points, height, color) {
  const rand = random(seed)
  return path(
    times(points.length, (i) => {
      const [x, y0] = points[i],
        y = y0 + 4,
        h = ~~(height * (0.1 + 0.9 * rand() ** 3))
      const w = h * (0.09 + rand() * 0.11)
      const side = (k) =>
        Array.from({ length: 9 }, (_, j) => [
          ~~(x + k * w * (0.19 + j * 0.085) * (0.85 + rand() * 0.25) * (j % 2 ? 0.48 : 1)),
          ~~(y - h * (0.8 - j * 0.115)),
        ])
      return `M${x} ${y - h}L${side(1).join(' ')} ${side(-1).reverse().join(' ')}Z`
    }),
    color,
  )
}

export function birds() {
  return group(
    times(5, (i) => {
      const [x, y, k] = [
        [0, 0, 0.8],
        [43, -29, 1.2],
        [81, -9, 0.65],
        [10, -50, 0.55],
        [108, -62, 0.42],
      ][i]
      return path(
        'M-16 -5Q-6 -5 0 0Q6 -7 17 -8Q5 -4 1 3L-1 3Q-7 -3 -16 -5Z',
        '#170f13',
        `transform="translate(${x} ${y}) scale(${k})"`,
      )
    }),
    'class="fly"',
  )
}

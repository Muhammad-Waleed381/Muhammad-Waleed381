import { readFileSync, writeFileSync } from 'node:fs'
import {
  svg,
  rect,
  dot,
  path,
  line,
  type,
  paper,
  star,
  group,
  times,
  gradient,
  radial,
  grain,
  random,
  n,
} from './drawing.mjs'
import { peak, sky, birds } from './landscape.mjs'
const { from, to, weeks } = JSON.parse(readFileSync('calendar.json', 'utf8'))
const total = weeks.reduce((a, b) => a + b, 0).toLocaleString('en-US')
const date = (iso) =>
  new Date(iso)
    .toLocaleDateString('en-GB', { timeZone: 'UTC', day: '2-digit', month: 'short', year: 'numeric' })
    .toUpperCase()
const range = date(from) + '  –  ' + date(to)
const rand = random(114)
const max = Math.max(1, ...weeks)
// Each point is a week. Keep the baseline and the vertical scale linear.
const scale = Math.min(186 / max, 116 / Math.max(1, ...weeks.slice(0, 26)))
const points = weeks.map((count, i) => [n(41 + (i * 1118) / (weeks.length - 1)), n(252 - scale * count)])
const trace = 'M' + points.join('L')
const defs =
  gradient('night', [
    [0, '#101424'],
    [0.38, '#362332'],
    [0.6, '#ac4635'],
    [0.78, '#fc8537'],
    [1, '#491417'],
  ]) +
  radial('glow', [
    [0, '#ffdf78'],
    [0.28, '#ff9e37', 0.87],
    [0.7, '#ff4c14', 0.24],
    [1, '#fd5022', 0],
  ]) +
  gradient('ground', [
    [0, '#3b1e24'],
    [0.66, '#110f17'],
    [1, '#0c0d12'],
  ]) +
  gradient(
    'edge',
    [
      [0, '#0b0c15', 0.8],
      [0.48, '#120d11', 0],
      [0.78, '#120d11', 0],
      [1, '#100c14', 0.4],
    ],
    'x2="1" y2="0"',
  ) +
  gradient('sun', [
    [0, '#fff8b2'],
    [0.58, '#ffc850'],
    [1, '#ff7035'],
  ]) +
  gradient(
    'ridge',
    [
      [0, '#ff7141'],
      [0.42, '#ffb86c'],
      [0.7, '#fff7bd'],
      [0.95, '#ff7b41'],
      [1, '#ff773c'],
    ],
    'x2="1" y2="0"',
  ) +
  grain(991, 0.12)
const css = `
@keyframes twinkle{50%{opacity:.19}}
.blink{animation:twinkle 5s ease-in-out infinite}
@keyframes flight{0%,100%{transform:translate(0,0)}50%{transform:translate(-26px,-10px)}}
.fly{animation:flight 13s ease-in-out infinite}
@keyframes glimmer{to{stroke-dashoffset:-1}}
.trace{stroke-dasharray:.034 .966;animation:glimmer 12s linear infinite}
@keyframes shoot{0%,74%,100%{opacity:0}75%{opacity:1;transform:translate(50px,-23px)}83%{opacity:0;transform:translate(-166px,78px)}}
.shoot{animation:shoot 11s linear infinite}
`
const shapes = [
  rect(0, 0, 1200, 317, 'url(#night)'),
  rect(154, -45, 1110, 546, 'url(#glow)'),
  rect(0, 0, 1200, 317, 'url(#edge)'),
  sky(2801, 1200, 174, 97),
  group(star(564, 60, 7) + star(878, 73, 4) + star(1135, 45, 8), 'class="blink"'),
  path('M511 75l87 -41l-84 42Z', paper, 'class="shoot"'),
  dot(699, 199, 85, 'url(#sun)'),
  times(32, () =>
    rect(
      280 + rand() * 630,
      125 + rand() * 90,
      35 + rand() * 147,
      1 + rand() * 1.4,
      '#ffbe59',
      `opacity="${n(rand() * 0.49)}"`,
    ),
  ),
  group(birds(), 'transform="translate(641 159) scale(.9)"'),
  peak(
    124,
    [
      [0, 161],
      [175, 174],
      [246, 142],
      [434, 183],
      [484, 170],
      [543, 198],
      [683, 224],
      [823, 154],
      [860, 182],
      [925, 117],
      [1006, 162],
      [1100, 121],
      [1200, 96],
    ],
    '#b74326',
    '#fa8c3f',
    0.71,
  ),
  peak(
    172,
    [
      [0, 127],
      [67, 171],
      [165, 155],
      [350, 204],
      [448, 188],
      [527, 210],
      [714, 229],
      [943, 169],
      [1060, 138],
      [1100, 165],
      [1200, 157],
    ],
    '#6e2926',
    '#df542a',
    0.62,
  ),
  peak(
    391,
    [
      [0, 139],
      [118, 180],
      [192, 167],
      [334, 218],
      [409, 211],
      [630, 241],
      [705, 240],
      [840, 209],
      [935, 212],
      [1200, 117],
    ],
    '#321b23',
    '#9a3225',
    0.47,
  ),
  peak(
    42,
    [
      [0, 187],
      [247, 230],
      [415, 236],
      [590, 268],
      [705, 266],
      [900, 214],
      [1200, 184],
    ],
    '#16121a',
    null,
    0.29,
    35,
  ),
  path('M0 252L' + points.join('L') + 'H1200V321H0Z', 'url(#ground)'),
  line(trace, '#ff4119', 10, 'stroke-linejoin="round" opacity=".18"'),
  line(trace, 'url(#ridge)', 3.3, 'stroke-linejoin="round"'),
  line(trace, '#fffbe6', 4.5, 'stroke-linejoin="round" class="trace" pathLength="1"'),
  times(points.length, (i) => dot(...points[i], i % 4 === 0 ? 3 : 1.7, '#ffe0a3')),
  group(
    type(total, 'display', 41, 35, 71, paper, -0.01, 168) +
      type('CONTRIBUTIONS', 'bold', 231, 44, 23, paper, 0.006) +
      type(range, 'mono', 232, 83, 14, '#ffd9bb', 0.035),
    'class="wide"',
  ),
  group(
    type(total, 'display', 38, 26, 82, paper, -0.01, 181) +
      type('CONTRIBUTIONS', 'bold', 240, 33, 30, paper, 0.005) +
      type(range, 'mono', 241, 83, 21, '#ffd9bb', -0.02),
    'class="small"',
  ),
  rect(0, 0, 1200, 317, 'url(#ink)'),
]
const start = new Date(from)
for (let i = 1; i <= 12; i++) {
  const date = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + i, 1))
  const x = 41 + (1118 * (date - start)) / (7 * (weeks.length - 1) * 86400000)
  const month = date.toLocaleDateString('en-US', { timeZone: 'UTC', month: 'short' }).toUpperCase()
  shapes.push(
    group(type(month, 'mono', Math.min(1115, x - 12), 278, 14, '#ffe1cb', 0.1), 'class="wide"'),
  )
  if (i % 2)
    shapes.push(
      group(type(month, 'mono', Math.min(1100, x - 21), 275, 24, '#ffe1cb', 0.04), 'class="small"'),
    )
}
svg(
  'activity',
  1200,
  317,
  `${total} GitHub contributions • ${range} • The bright line follows weekly totals.`,
  shapes,
  { defs, css },
)

// The text alternative follows the same snapshot as the chart.
const longDate = (iso) =>
  new Date(iso).toLocaleDateString('en-GB', {
    timeZone: 'UTC',
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
const alt = `Weekly GitHub contributions from ${longDate(from)} through ${longDate(to)}. Each peak represents a week, with ${total} contributions in total.`
const readme = readFileSync('../README.md', 'utf8')
const activityImage = /(src="\.\/assets\/activity\.svg"[^>]*alt=")[^"]*"/
if (!activityImage.test(readme))
  throw new Error('Missing activity image or text alternative in README.md')
const changed = readme.replace(activityImage, (_, prefix) => prefix + alt + '"')
if (changed !== readme) writeFileSync('../README.md', changed)

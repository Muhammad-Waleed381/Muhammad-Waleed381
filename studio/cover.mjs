import {
  svg,
  rect,
  dot,
  path,
  type,
  paper,
  orange,
  star,
  group,
  times,
  gradient,
  radial,
  grain,
  random,
  n,
} from './drawing.mjs'
import { sky, peak } from './landscape.mjs'
import { eagle } from './eagle.mjs'

const rand = random(755)
const defs =
  gradient('sky', [
    [0, '#0d0e15'],
    [0.46, '#18141b'],
    [0.78, '#742921'],
    [1, '#fe6422'],
  ]) +
  radial('dusk', [
    [0, '#ff9e31'],
    [0.3, '#ff5a1d', 0.9],
    [0.58, '#df3719', 0.4],
    [1, '#ab2e14', 0],
  ]) +
  gradient(
    'shadow',
    [
      [0, '#0b0d12'],
      [0.32, '#0e0e13', 0.99],
      [0.65, '#0e0e13', 0],
    ],
    'x2="1" y2="0"',
  ) +
  gradient('sun', [
    [0, '#ffae49'],
    [0.27, '#ff7528'],
    [0.7, '#ff4021'],
    [1, '#d62111'],
  ]) +
  '<clipPath id="disc"><circle cx="894" cy="288" r="219"/></clipPath>' +
  radial('valley', [
    [0, '#f75a21', 0.67],
    [1, '#ff672e', 0],
  ]) +
  grain(33, 0.105)
const css = `
@keyframes flicker{0%,100%{opacity:.26}50%{opacity:.93}}
.blink{animation:flicker 5.6s ease-in-out infinite}
@keyframes spark{0%{transform:translate(-8px,16px);opacity:0}20%,75%{opacity:.94}100%{transform:translate(29px,-76px);opacity:0}}
.spark{animation:spark 8s linear infinite}
@keyframes pass{0%,100%{transform:translateX(-18px)}50%{transform:translateX(36px)}}
.cloud{animation:pass 16s ease-in-out infinite}
@keyframes glint{0%,53%,61%,100%{opacity:1}57%{opacity:.45}}
.glint{animation:glint 7s ease-in-out infinite}
@keyframes cursor{50%{opacity:0}}
.cursor{animation:cursor 1.3s steps(1) infinite}`
const shapes = [
  rect(0, 0, 1200, 570, 'url(#sky)'),
  rect(170, -170, 1430, 1160, 'url(#dusk)'),
  rect(0, 0, 1200, 570, 'url(#shadow)'),
  sky(31, 1200, 416, 110),
  dot(894, 288, 219, 'url(#sun)'),
  group(
    times(43, (i) =>
      rect(650, 208 + 7 * i, 500, 0.3 + 0.075 * i, '#9f1e0f', `opacity="${n(0.05 + i * 0.009)}"`),
    ),
    'clip-path="url(#disc)"',
  ),
  group(
    times(35, (i) => {
      const x = i % 2 ? 632 + rand() * 100 : 1045 + rand() * 140,
        y = 170 + rand() * 213
      return path(
        `M${~~x} ${~~y}l${~~(rand() * 140 + 32)} -2l-20 2l${~~(rand() * 43)} 1l-122 1Z`,
        '#ff994c',
        `opacity="${n(rand() * 0.5)}"`,
      )
    }),
    'class="cloud"',
  ),
  rect(0, 419, 510, 186, 'url(#valley)'),
  peak(
    234,
    [
      [0, 442],
      [101, 483],
      [164, 462],
      [223, 493],
      [355, 478],
      [407, 488],
      [445, 469],
      [562, 444],
      [606, 422],
      [696, 307],
      [735, 351],
      [887, 396],
      [991, 379],
      [1060, 310],
      [1110, 337],
      [1200, 256],
    ],
    '#ad3521',
    '#f26631',
    0.58,
  ),
  peak(
    47,
    [
      [0, 466],
      [113, 484],
      [242, 516],
      [376, 495],
      [472, 460],
      [510, 475],
      [633, 362],
      [717, 413],
      [840, 454],
      [934, 429],
      [1084, 378],
      [1170, 300],
      [1200, 311],
    ],
    '#662026',
    '#c64322',
    0.52,
  ),
  peak(
    688,
    [
      [0, 467],
      [126, 491],
      [256, 537],
      [355, 532],
      [489, 490],
      [592, 427],
      [623, 448],
      [703, 408],
      [780, 441],
      [1092, 422],
      [1124, 394],
      [1200, 360],
    ],
    '#35191b',
    '#852725',
    0.56,
  ),
  peak(
    901,
    [
      [0, 465],
      [107, 529],
      [199, 543],
      [417, 537],
      [622, 472],
      [683, 445],
      [864, 502],
      [1078, 483],
      [1200, 415],
    ],
    '#1b1115',
    '#4b211e',
  ),
  peak(
    32,
    [
      [0, 492],
      [150, 525],
      [323, 549],
      [442, 539],
      [608, 476],
      [738, 460],
      [951, 499],
      [1082, 456],
      [1200, 429],
    ],
    '#100e12',
    null,
    0.23,
    56,
  ),
  eagle(894, 98, 2.05),
  group(star(834, 196, 5) + star(951, 196, 5), 'class="blink"'),
  group(
    times(42, (i) => {
      const x = ~~(rand() * 760 + 452),
        y = ~~(rand() * 240 + 332)
      return path(
        `M${x} ${y}l${1 + ~~(rand() * 4)} -${2 + ~~(rand() * 6)}l-1 5Z`,
        i % 2 ? '#ff581c' : '#ffaf50',
        `class="spark" style="animation-delay:-${n(rand() * 8)}s;animation-duration:${n(5 + rand() * 6)}s"`,
      )
    }),
  ),
  group(star(632, 91, 13) + star(410, 42, 4) + star(1127, 125, 6) + star(740, 59, 3), 'class="blink"'),
  path(
    'M61 66L83 38L93 51L101 41L121 66H112L101 52L95 60L89 54L81 66H72L82 54L84 56L87 53L83 48L69 66Z',
    orange,
  ),
  group(
    type('AI ENGINEER', 'mono', 139, 46, 14, paper, 0.085) +
      star(316, 53, 6, orange) +
      type('PAKISTAN', 'mono', 339, 46, 14, paper, 0.085),
    'class="wide"',
  ),
  group(
    type('AI ENGINEER', 'mono', 145, 41, 25, paper, 0.005) +
      star(400, 53, 8, orange) +
      type('PAKISTAN', 'mono', 424, 41, 25, paper, 0.005),
    'class="small"',
  ),
  type('MUHAMMAD', 'heavy', 63, 120, 69, paper, -0.043, 531),
  type('WALEED', 'display', 60, 209, 156, paper, -0.008, 538),
  group(
    type('Making computers do dumb things faster.', 'regular', 64, 403, 19, '#ffe8cc', -0.015, 500) +
      rect(574, 402, 12, 25, orange, 'class="cursor"'),
    'class="wide"',
  ),
  group(
    rect(0, 370, 610, 156, 'url(#shadow)', 'opacity=".7"') +
      type('Making computers do', 'regular', 63, 390, 30, paper, -0.018) +
      type('dumb things faster.', 'regular', 63, 441, 30, paper, -0.018) +
      rect(460, 440, 18, 34, orange, 'class="cursor"'),
    'class="small"',
  ),
  rect(0, 0, 1200, 570, 'url(#ink)'),
]
svg(
  'cover',
  1200,
  570,
  'Muhammad Waleed • AI engineer in Pakistan. Making computers do dumb things faster.',
  shapes,
  { css, defs },
)

import {
  dot,
  gradient,
  grain,
  group,
  line,
  paper,
  path,
  radial,
  rect,
  star,
  svg,
  times,
  type,
} from './drawing.mjs'
import { sky } from './landscape.mjs'

// Local coordinates are centered on each medal. The illustrations extend
// beyond their rims, as if they were cut out of separate enamel pieces.
const ink = '#100f21'
const edge = `stroke="${ink}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`
function pair() {
  // Two origami swallows, flying in opposite directions.
  function swallow(light, mid, dark, shadow) {
    return (
      path('M-87 -13L-27 -22L-65 -87L19 -50L45 -56L73 -39L46 -38L17 -8L-52 19L-34 -1Z', mid, edge) +
      path('M-65 -87L19 -50L26 -29L-28 -50Z', light) +
      path('M-65 -87L-7 -30L-27 -22Z', dark) +
      path('M-87 -13L26 -29L-34 -1Z', light) +
      path('M-52 19L26 -29L17 -8Z', shadow) +
      path('M26 -29L45 -56L73 -39L46 -38Z', light) +
      path('M46 -38L17 -8L26 -29Z', dark) +
      dot(46, -46, 2.8, ink)
    )
  }
  return group(
    swallow('#fff2cb', '#ff9652', '#ee5431', '#ff8635') +
      group(swallow('#ebfbff', '#73deff', '#438bdf', '#815aff'), 'transform="rotate(180)"'),
    'class="pair"',
  )
}

function shark() {
  return (
    group(
      path(
        'M-98 -42Q-71 -60 -17 -53L29 -76L29 -41Q54 -30 71 -5Q89 -23 101 -21L90 6L95 32L66 14Q22 36 -15 22L-6 53L-43 31L-70 15L-35 4L-75 -17L-92 -18Z',
        '#6fc8fb',
        edge,
      ) +
        path(
          'M-98 -42Q-57 -50 -17 -44L29 -76L29 -41L10 -43Q56 -25 71 3L90 6L95 32L66 14Q22 36 -15 22L-43 31L-70 15L-35 4L-75 -17L-92 -18Z',
          '#2880da',
        ) +
        path('M-92 -18L-98 -42Q-62 -26 -22 -21Q3 7 51 10Q-6 42 -70 15L-35 4L-75 -17Z', '#ecffff') +
        path('M-78 -18L-34 -10L-45 12L-70 15L-51 6Z', '#151533', edge) +
        path(
          'M-74 -18L-38 -11L-48 -4L-50 -12L-57 -7L-60 -14L-65 -12ZM-63 13L-52 6L-51 11L-43 4L-44 13Z',
          paper,
        ) +
        path('M-13 2Q9 6 35 43L-4 31L-20 19Z', '#52b9ff', edge) +
        path('M-20 19L35 43L-4 31Z', '#1775ca') +
        path('M-76 -37L-49 -32L-57 -24L-68 -25Z', ink) +
        dot(-63, -30, 2.5, paper) +
        line('M-28 -28L-35 -17M-20 -25L-27 -14M-12 -22L-19 -11', '#163165', 3),
      'class="shark" transform="rotate(12)"',
    ) +
    path('M-83 68Q-99 34 -57 23Q-64 40 -48 42Q-24 46 -4 35Q8 66 50 45Q36 79 -18 80Z', '#46bcff', edge) +
    path('M-83 68Q-99 34 -57 23Q-64 40 -48 42Q-24 46 -4 35Q-17 56 -48 55Q-79 50 -83 68Z', '#deffff') +
    path('M-83 68Q-41 58 -18 80Q-1 65 42 56Q19 98 -50 85Z', '#286def') +
    dot(-83, 25, 4, '#affbff') +
    dot(-66, 13, 3, '#fff')
  )
}

function rocket() {
  return group(
    group(
      path('M-20 36Q-30 57 0 108Q33 55 19 36Z', '#ff4d20', edge) +
        path('M-13 43Q-17 64 0 92Q18 60 13 43Z', '#ffb128') +
        path('M-7 42Q-8 60 0 75Q9 55 7 42Z', paper),
      'class="jet"',
    ) +
      path('M-24 -6Q-63 17 -53 68L-29 45H29L53 68Q63 17 24 -6Z', '#f3342d', edge) +
      path('M-26 1L-46 46L-28 34H27L47 46L26 1Z', '#9d182b') +
      path('M-26 26L-18 45H18L26 26Z', '#68629c', edge) +
      path('M0 -108Q-48 -62 -27 30L0 35L27 30Q48 -62 0 -108Z', '#fff3d9', edge) +
      path('M0 -108Q18 -69 11 4L0 35L27 30Q48 -62 0 -108Z', '#e5b8a2') +
      path('M-25 -67Q-17 -91 0 -108Q18 -88 25 -67Q0 -61 -25 -67Z', '#ff4d24', edge) +
      dot(0, -28, 21, ink) +
      dot(0, -28, 16, '#45cdee') +
      dot(0, -28, 12, '#215494') +
      dot(-5, -33, 6, '#d4fbfe') +
      path('M0 0L-8 38L0 58L8 38Z', '#ff5332', edge),
    'transform="rotate(40)"',
  )
}

function lightning() {
  const wing =
    path(
      'M-106 -34L-12 -20L-32 25L-59 21L-75 5L-56 7L-83 -1L-93 -14L-65 -10L-97 -21Z',
      '#ffdfa5',
      edge,
    ) + path('M-106 -34L-12 -20L-15 -12L-97 -21ZM-93 -14L-41 -6L-45 -1L-83 -1Z', '#fffbee')
  const bolt = 'M25 -104L-58 11L-9 8L-31 106L63 -27L14 -19Z'
  return (
    wing +
    group(wing, 'transform="scale(-1 1)"') +
    path(bolt, '#c65111', `transform="translate(3 6)" ${edge}`) +
    path(bolt, '#ffca26', edge) +
    path('M25 -104L-58 11L-32 0L-2 -3ZM-31 106L-9 8L-2 -3L7 5Z', '#fffac4') +
    path('M-31 106L63 -27L7 5Z', '#ff9308') +
    path('M-2 -3L63 -27L7 5Z', '#fff399')
  )
}

const medals = [
  ['Pair Extraordinaire', 2, '#c283ff', '#4a238b', pair()],
  ['Pull Shark', 3, '#6aefff', '#10429d', shark()],
  ['YOLO', 1, '#ff7145', '#972032', rocket()],
  ['Quickdraw', 1, '#ffca47', '#b2570d', group(lightning(), 'transform="scale(.93)"')],
]
const css = `
@keyframes glisten{to{transform:rotate(360deg)}}
.orbit{animation:glisten 16s linear infinite}
@keyframes flash{0%,100%{opacity:.33}42%{opacity:1}}
.blink{animation:flash 3.4s ease-in-out infinite}
@keyframes drift{50%{transform:rotate(-6deg)}}
.pair{animation:drift 6s ease-in-out infinite}
@keyframes swim{0%,100%{transform:rotate(12deg)}50%{transform:translate(1px,-7px) rotate(16deg)}}
.shark{animation:swim 5s ease-in-out infinite}
@keyframes exhaust{50%{transform:scaleY(.76)}}
.jet{animation:exhaust .75s ease-in-out infinite;transform-origin:0 40px}
`
function medal([name, tier, accent, shade, art], i) {
  const rim = (r, stroke, w, extra = '') =>
    dot(0, 0, r, 'none', `stroke="${stroke}" stroke-width="${w}" ${extra}`)
  const tierTag =
    tier === 1
      ? ''
      : group(
          rect(
            -28,
            -17,
            56,
            34,
            i === 0 ? '#ffb068' : '#d2eeff',
            `rx="16" stroke="${ink}" stroke-width="5"`,
          ) + type('×' + tier, 'heavy', -15, -9, 18, '#15101b', -0.03, 30),
          'transform="translate(69 66)"',
        )
  const width = [232, 136, 73, 145][i]
  return (
    dot(0, 0, 149, `url(#glow${i})`) +
    dot(0, 4, 92, ink) +
    dot(0, 0, 90, `url(#disc${i})`) +
    rim(88, accent, 4) +
    rim(83, '#101122', 5) +
    rim(78, accent, 2, 'stroke-dasharray="1 6" opacity=".66"') +
    rim(
      88,
      '#fff6c7',
      4,
      `stroke-dasharray="45 95 6 130.46" class="orbit" style="animation-delay:-${3 * i}s"`,
    ) +
    art +
    tierTag +
    group(
      star(-93, -62, 9, accent) + star(99, -54, 7) + star(-112, 24, 5) + star(89, 44, 6, accent),
      `class="blink" style="animation-delay:-${0.83 * i}s"`,
    ) +
    type(name, 'bold', -width / 2, 118, 20, paper, -0.04, width)
  )
}
function render(columns) {
  const width = columns * 300,
    height = (4 / columns) * 296
  const defs =
    grain(88, 0.08) +
    medals
      .map(
        ([, , accent, shade], i) =>
          radial('glow' + i, [
            [0, shade, 0.9],
            [0.7, shade, 0.22],
            [1, shade, 0],
          ]) +
          gradient('disc' + i, [
            [0, shade],
            [0.57, '#1b1630'],
            [1, shade],
          ]),
      )
      .join('')
  const content = medals.map((item, i) =>
    group(
      medal(item, i),
      `transform="translate(${150 + 300 * (i % columns)} ${125 + 296 * Math.floor(i / columns)})"`,
    ),
  )
  svg(
    columns === 4 ? 'achievements' : 'achievements-compact',
    width,
    height,
    'Pair Extraordinaire ×2, Pull Shark ×3, YOLO and Quickdraw',
    [
      rect(0, 0, width, height, '#0e0e18'),
      sky(914, width, height, 72),
      ...content,
      rect(0, 0, width, height, 'url(#ink)'),
      rect(
        1,
        1,
        width - 2,
        height - 2,
        'none',
        'stroke="#fff" stroke-opacity=".12" stroke-width="2" rx="17"',
      ),
    ],
    { defs, css },
  )
}
render(4)
render(2)

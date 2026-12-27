import {
  svg,
  rect,
  dot,
  path,
  line,
  type,
  paper,
  group,
  times,
  gradient,
  radial,
  grain,
  random,
  n,
} from './drawing.mjs'
import { sky } from './landscape.mjs'

const W = 590,
  H = 389
const { PI, sin, cos, exp } = Math
const label = '#d6d4d2'
const baseCSS = `
@keyframes shimmer{0%,100%{opacity:.29}50%{opacity:.95}}
.blink{animation:shimmer 5s ease-in-out infinite}
@keyframes track{to{stroke-dashoffset:-1}}
@keyframes swell{0%,100%{transform:scaleY(.7)}50%{transform:scaleY(1.12)}}
`
function card({ file, name, tools, desc, color, art, base, css, defs = '', center = 145 }) {
  const background = radial('lit', [
    [0, color, 0.21],
    [0.5, color, 0.075],
    [1, color, 0],
  ])
  const compact = file === 'giraph' ? ['Giraph', 'Data dashboards'] : ['OpenClaw', 'Security Auditor']
  const shapes = [
    rect(0, 0, W, H, base),
    rect(-130, center - 215, 850, 430, 'url(#lit)'),
    sky(90, W, 268, 59),
    art,
    rect(0, 216, W, H - 216, 'url(#fade)'),
    group(type(tools, 'mono', 34, 32, 14, color, 0.06), 'class="wide"'),
    line('M531 55L555 31M532 31H555V54', paper, 3.3),
    group(
      type(name, 'bold', 32, 276, 31, paper, -0.05, name.length > 20 ? 521 : 0) +
        type(desc, 'regular', 34, 334, 18.7, label, -0.014),
      'class="wide"',
    ),
    group(
      type(compact[0], 'bold', 32, 254, 51, paper, -0.04) +
        type(compact[1], 'regular', 34, 329, 30, label, -0.02),
      'class="small"',
    ),
    rect(0, 0, W, H, 'url(#ink)'),
    rect(1, 1, W - 2, H - 2, 'none', 'stroke="#ffece4" stroke-opacity=".12" stroke-width="2" rx="17"'),
  ]
  svg(file, W, H, `${name} — ${desc} • ${tools}`, shapes, {
    compact: 300,
    defs:
      background +
      gradient('fade', [
        [0, base, 0],
        [0.35, base, 0.9],
        [0.55, base],
        [1, base],
      ]) +
      grain(17, 0.09) +
      defs,
    css: baseCSS + css,
  })
}

// Strands of the waveform breathe in small groups. Thin peaks of light
// follow the same curves without interpolating thousands of vertices.
function dictate() {
  const rand = random(6)
  const defs = gradient(
    'audio',
    [
      [0, '#2b58df'],
      [0.2, '#477bff'],
      [0.39, '#3addee'],
      [0.51, '#dbffff'],
      [0.69, '#3ef6ff'],
      [0.9, '#347af6'],
      [1, '#345dfa'],
    ],
    'x2="1" y2="0"',
  )
  const bars = times(111, (i) => {
    const x = i * 5.4
    const h = (5 + rand() ** 2 * 61) * (0.28 + sin((i / 110) * PI) ** 2)
    return line(`M${n(x)} ${n(157 - h)}v${n(2 * h)}`, '#71d9ff', 1.2, 'stroke-dasharray="2 3"')
  })
  const wave = times(11, (k) => {
    const strands = times(5, (j) => {
      const a = (k * 5 + j) / 54
      const d = `M-25 ${154 + ~~(a * 12)}
       C45 ${190 - ~~(a * 70)} 75 ${49 + ~~(a * 160)} 151 155
       S239 ${239 - ~~(a * 240)} 294 150
       S379 ${13 + ~~(a * 265)} 448 156
       S552 ${194 - ~~(a * 101)} 622 149`
      const curve = line(d, 'url(#audio)', 1.5, `opacity="${n(0.48 + 0.19 * cos(a * PI * 2))}"`)
      return (
        curve +
        (j === 0
          ? line(d, '#e1ffff', 1.6, `class="trail" pathLength="1" style="animation-delay:-${n(3 * a)}s"`)
          : '')
      )
    })
    return group(strands, `class="wave" style="animation-delay:-${n(k * 0.23)}s"`)
  })
  const sparkles = times(91, (i) => {
    const x = rand() * W
    const y = 151 + (rand() - 0.5) * 190 * sin((x / W) * PI)
    return dot(x, y, 0.5 + rand() * 1.6, '#87f3ff', `opacity="${n(rand())}"`)
  })
  return {
    file: 'opendictate',
    name: 'OpenDictate',
    tools: 'RUST  /  TAURI',
    desc: 'Type with your voice in any app, offline.',
    color: '#73e5ff',
    base: '#0a101a',
    art: group(bars, 'opacity=".36"') + wave + sparkles,
    defs,
    css: `.wave{transform-origin:295px 154px;animation:swell 3.8s ease-in-out infinite}
    .trail{stroke-dasharray:.045 .955;animation:track 3.6s linear infinite}`,
  }
}

function giraph() {
  const defs =
    gradient('front', [
      [0, '#57efb9'],
      [0.32, '#139973'],
      [1, '#073632'],
    ]) +
    gradient('side', [
      [0, '#0caa89'],
      [0.5, '#085d53'],
      [1, '#06221e'],
    ])
  const project = (i, j) => [295 + (i - j) * 30, 135 + (i + j) * 11.3]
  const base = group(
    times(22, (j) => {
      const x = (j - 11) * 60 + 295
      return line(`M${x - 250} 90l595 224M${x + 250} 90l-595 224`, '#3af0ad', 1)
    }),
    'opacity=".18"',
  )
  const rand = random(101)
  let cubes = ''
  for (let i = 0; i < 8; i++) {
    for (let j = 0; j < 8; j++) {
      const [x, y] = project(i, j)
      const h = ~~(
        11 +
        rand() ** 1.7 * 44 +
        75 * exp(-(((i - 4.5) / 1.7) ** 2 + ((j - 2.5) / 1.7) ** 2)) +
        31 * sin((i + j) * 0.75) ** 2
      )
      const cube =
        path(`M-13 0l13 5v-${h}l-13 -5Z`, 'url(#front)') +
        path(`M13 0l-13 5v-${h}l13 -5Z`, 'url(#side)') +
        group(
          path('M-13 0L0 -5L13 0L0 5Z', h > 89 ? '#deffc0' : '#71ffd2') +
            line(`M-13 0L0 5L13 0`, '#ecffbf', 1.2),
          `transform="translate(0 -${h})"`,
        ) +
        line(`M0 5v-${h}`, '#a0ffce', 0.7, 'opacity=".7"')
      cubes += group(
        group(cube, `class="column" style="animation-delay:-${n((i + j) * 0.32 + j * 0.07)}s"`),
        `transform="translate(${n(x)} ${n(y)})"`,
      )
    }
  }
  return {
    file: 'giraph',
    name: 'Giraph',
    tools: 'TYPESCRIPT  /  NEXT.JS',
    desc: 'Turn spreadsheets into dashboards.',
    color: '#75efc3',
    base: '#091615',
    art: base + cubes,
    defs,
    css: `@keyframes rise{0%,100%{transform:scaleY(.85)}45%{transform:scaleY(1.06)}70%{transform:scaleY(.62)}}.column{animation:rise 6.2s ease-in-out infinite}`,
  }
}

function auditor() {
  const shield = 'M295 54Q326 76 382 82C382 168 364 217 295 250C226 217 208 168 208 82Q263 76 295 54Z'
  const defs =
    gradient('metal', [
      [0, '#ffb163'],
      [0.5, '#ff5428'],
      [1, '#ffac4b'],
    ]) +
    gradient(
      'glass',
      [
        [0, '#913317'],
        [0.48, '#391516'],
        [1, '#d54818'],
      ],
      'x1="0" y1="0" x2=".96" y2=".3"',
    ) +
    gradient('scan', [
      [0, '#ff8624', 0],
      [1, '#ff7d1b', 0.6],
    ]) +
    `<clipPath id="shield">${path(shield, 'white')}</clipPath>`
  const circuitry = times(2, (k) =>
    group(
      times(13, (i) => {
        const y = 66 + i * 15
        const b = ~~(78 + 42 * sin(i * 4) + i * 3)
        const d = `M-10 ${y}H${b}l${24 + i} ${(6 - i) * 6}h130`
        return (
          line(d, '#f4642c', 1.4, 'opacity=".31"') +
          dot(b, y, 2.7, '#ff7233') +
          line(
            d,
            '#ffbc6e',
            2.5,
            `pathLength="1" class="electric" style="animation-delay:-${n(i * 0.65)}s"`,
          )
        )
      }),
      k ? 'transform="translate(590 0) scale(-1 1)"' : '',
    ),
  )
  const plate =
    path(shield, '#220f12', 'stroke="#fe4716" stroke-width="14" opacity=".48"') +
    path(shield, 'url(#glass)', 'stroke="url(#metal)" stroke-width="3"') +
    group(
      times(9, (i) => {
        const s = n(0.96 - i * 0.039)
        return line(
          shield,
          '#ff9051',
          1.4,
          `transform="translate(295 149) scale(${s}) translate(-295 -149)" opacity="${n(0.9 - i * 0.083)}"`,
        )
      }) +
        rect(201, 25, 184, 250, '#11090c', 'opacity=".42"') +
        rect(295, 24, 100, 239, '#ff4c16', 'opacity=".13"') +
        path('M285 153A21 21 0 1 1 305 153L311 187H279Z', '#ffe4ad') +
        group(
          rect(204, 16, 183, 65, 'url(#scan)') + rect(204, 79, 183, 2.6, '#fff0b2'),
          'class="sweep"',
        ),
      'clip-path="url(#shield)"',
    )
  return {
    file: 'openclaw',
    name: 'OpenClaw Security Auditor',
    tools: 'CLAWHUB SKILL',
    desc: 'Run 15+ checks and rank fixes by risk.',
    color: '#ff985f',
    base: '#170e10',
    art: circuitry + plate,
    defs,
    css: `@keyframes scan{0%,100%{transform:translateY(-26px)}50%{transform:translateY(179px)}}
    .sweep{animation:scan 5s ease-in-out infinite}.electric{stroke-dasharray:.045 .955;animation:track 4s linear infinite}`,
  }
}

function feature({ file, name, tools, desc, base, color, art, defs, css }) {
  const fade = gradient(
    'edge',
    [
      [0, base],
      [0.415, base],
      [0.58, base, 0],
    ],
    'x2="1" y2="0"',
  )
  const glow = radial('halo', [
    [0, color, 0.22],
    [0.6, '#1460ab', 0.13],
    [1, color, 0],
  ])
  svg(
    file,
    1200,
    318,
    `${name} — ${desc}`,
    [
      rect(0, 0, 1200, 318, base),
      rect(270, -170, 1260, 660, 'url(#halo)'),
      sky(24, 1200, 318, 112),
      group(art, 'transform="translate(484 2) scale(1.245 1)"'),
      rect(0, 0, 1200, 318, 'url(#edge)'),
      group(
        type(tools, 'mono', 43, 45, 16, color, 0.06) +
          type(name, 'bold', 41, 99, 57, paper, -0.054) +
          type('Press a shortcut and speak. Your words', 'regular', 43, 204, 20, label, -0.012) +
          type('appear in any app, even offline.', 'regular', 43, 244, 20, label, -0.012),
        'class="wide"',
      ),
      group(
        type(tools, 'mono', 43, 39, 23, color, 0.02) +
          type(name, 'bold', 41, 89, 62, paper, -0.054) +
          type('Voice typing that', 'regular', 43, 194, 32, label, -0.018) +
          type('works offline.', 'regular', 43, 247, 32, label, -0.018),
        'class="small"',
      ),
      line('M1127 69L1154 42M1128 42H1154V68', paper, 3.5),
      rect(0, 0, 1200, 318, 'url(#ink)'),
      rect(1, 1, 1198, 316, 'none', 'stroke="#ffece4" stroke-opacity=".12" stroke-width="2" rx="17"'),
    ],
    { defs: defs + fade + glow + grain(104, 0.1), css: baseCSS + css },
  )
}
feature(dictate())
card(auditor())
card(giraph())

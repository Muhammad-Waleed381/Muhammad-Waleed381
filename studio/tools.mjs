import { readFileSync } from 'node:fs'
import { path, rect, svg, group, line, orange, gradient } from './drawing.mjs'

const tools = [
  ['Python', 'python', '#f7cf62'],
  ['Rust', 'rust', '#ff986a'],
  ['Go', 'go', '#60d7f7'],
  ['C++', 'cplusplus', '#78a7ef'],
  ['TypeScript', 'typescript', '#6daaff'],
  ['PyTorch', 'pytorch', '#ff674b'],
  ['React', 'react', '#75dcfa'],
  ['Solidity', 'solidity', '#dad3f1'],
  ['Docker', 'docker', '#69b9fa'],
  ['Linux', 'linux', '#fbe7ae'],
]
function icon(slug) {
  const source = readFileSync(`node_modules/simple-icons/icons/${slug}.svg`, 'utf8')
  return source.match(/<path d="([^"]+)"/)[1]
}
const scale = [1.99, 2.08, 2.61, 1.96, 1.8, 1.93, 2.14, 1.98, 2.27, 1.98]
const background = gradient('bg', [
  [0, '#15171f'],
  [1, '#0d0e13'],
])
function stack(cols) {
  const width = cols * 120,
    height = (tools.length / cols) * 143
  const content = tools.map(([name, slug, color], i) => {
    const size = scale[i],
      cx = 60 + (i % cols) * 120,
      dy = ~~(i / cols) * 143
    return group(
      path(
        icon(slug),
        color,
        `transform="translate(${cx - 12 * size} ${56 - 12 * size}) scale(${size})"`,
      ) +
        `<text x="${cx}" y="112" text-anchor="middle" font-size="21.5" font-family="Arial,Helvetica,sans-serif" font-weight="500" fill="#ede6df">${name}</text>`,
      `transform="translate(0 ${dy})"`,
    )
  })
  svg(
    cols === 10 ? 'stack' : 'stack-compact',
    width,
    height,
    tools.map((t) => t[0]).join(', '),
    [
      rect(0, 0, width, height, 'url(#bg)'),
      ...content,
      rect(
        1,
        1,
        width - 2,
        height - 2,
        'none',
        'stroke="#fff" stroke-width="2" stroke-opacity=".11" rx="17"',
      ),
    ],
    { defs: background },
  )
}
stack(10)
stack(5)
svg('mark', 32, 24, '', [path('M0 22L10 2H16L6 22ZM9 22L19 2H25L15 22ZM18 22L28 2H32L22 22Z', orange)], {
  radius: 0,
})

// Small contact glyphs sit next to native GitHub links.
svg(
  'mail',
  24,
  24,
  'Email',
  [
    rect(2, 4.5, 20, 15, 'none', `stroke="${orange}" rx="3" stroke-width="2.2"`),
    line('M3 6L12 13L21 6', orange, 2.2),
  ],
  { radius: 0 },
)
svg(
  'linkedin',
  24,
  24,
  'LinkedIn',
  [
    rect(1, 1, 22, 22, '#287dd2', 'rx="3"'),
    path(
      'M4.5 9H8V19.8H4.5ZM10 9H13.3V10.5Q14.5 8.6 17 8.6Q20.5 8.6 20.5 13.2V19.8H17V14Q17 11.8 15.3 11.8Q13.5 11.8 13.5 14V19.8H10Z M4.3 5.8a2 2 0 1 0 4 0a2 2 0 1 0 -4 0',
      '#fff',
    ),
  ],
  { radius: 0 },
)
svg('discord', 24, 24, 'Discord', [path(icon('discord'), '#7985ff')], { radius: 0 })

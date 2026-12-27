// Type is outlined so the poster looks the same on every operating system.
import { readFileSync, writeFileSync } from 'node:fs'
import opentype from 'opentype.js'

export const paper = '#fff2da',
  orange = '#ff6233'
export const n = (x) => +x.toFixed(2)
export const times = (count, fn) => Array.from({ length: count }, (_, i) => fn(i)).join('')
export function random(seed) {
  return () => (seed = (Math.imul(1664525, seed) + 1013904223) >>> 0) / 4294967296
}
export const xml = (s) => s.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
export const path = (d, fill, extra = '') => `<path fill="${fill}" d="${d}" ${extra}/>`
export const line = (d, color, width = 1, extra = '') =>
  path(d, 'none', `stroke="${color}" stroke-width="${width}" ${extra}`)
export const rect = (x, y, w, h, fill, extra = '') =>
  `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" fill="${fill}" ${extra}/>`
export const dot = (x, y, r, fill, extra = '') =>
  `<circle cx="${n(x)}" cy="${n(y)}" r="${n(r)}" fill="${fill}" ${extra}/>`
export const group = (inner, extra = '') => `<g ${extra}>${inner}</g>`
export const gradient = (id, stops, props = 'x2="0" y2="1"', tag = 'linearGradient') =>
  `<${tag} id="${id}" ${props}>${stops.map(([offset, color, a = 1]) => `<stop offset="${offset}" stop-color="${color}" stop-opacity="${a}"/>`).join('')}</${tag}>`
export const radial = (id, stops) => gradient(id, stops, '', 'radialGradient')
export const star = (x, y, r, c = paper) =>
  path(
    'M0 -1Q.07 -.07 1 0Q.07 .07 0 1Q-.07 .07 -1 0Q-.07 -.07 0 -1Z',
    c,
    `transform="translate(${x} ${y}) scale(${r})"`,
  )
const font = (name, weight) =>
  opentype.parse(
    new Uint8Array(
      readFileSync(`node_modules/@fontsource/${name}/files/${name}-latin-${weight}-normal.woff`),
    ).buffer,
  )
const fonts = {
  display: font('anton', 400),
  bold: font('space-grotesk', 700),
  regular: font('inter', 500),
  heavy: font('inter', 800),
  mono: font('ibm-plex-mono', 500),
}
// x,y are the top left of visible ink, sizes expressed as cap heights
export function type(text, face, x, y, size, color = paper, space = 0, width = 0) {
  const faceFont = fonts[face]
  const scale = size / -faceFont.getPath('H', 0, 0, 100).getBoundingBox().y1
  const outline = faceFont.getPath(text, 0, 0, 100 * scale, { letterSpacing: space })
  const { x1, x2 } = outline.getBoundingBox()
  const sx = width ? width / (x2 - x1) : 1
  return path(
    outline.toPathData(2),
    color,
    `aria-label="${xml(text)}" transform="translate(${n(x - x1 * sx)} ${n(y + size)}) scale(${+sx.toFixed(5)} 1)"`,
  )
}
export function svg(
  file,
  w,
  h,
  title,
  content,
  { defs = '', css = '', radius = 18, compact = 580 } = {},
) {
  const markup = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-labelledby="title">
<title id="title">${xml(title)}</title>
<defs><clipPath id="bounds"><rect width="${w}" height="${h}" rx="${radius}"/></clipPath>${defs}</defs>
<style>.small{display:none}
@media(max-width:${compact}px){.small{display:inline}.wide{display:none}}
${css}
@media (prefers-reduced-motion:reduce){*{animation:none!important}}
</style>
<g clip-path="url(#bounds)">${content.join('\n')}</g>
</svg>\n`
  writeFileSync('../assets/' + file + '.svg', markup)
}
// A repeating, deterministic fleck of ink on the large flat areas.
export function grain(seed, opacity = 0.14) {
  const rand = random(seed)
  return (
    `<pattern id="ink" width="117" height="103" patternUnits="userSpaceOnUse">` +
    times(2, (i) =>
      path(
        times(575, () => `M${~~(rand() * 117)} ${~~(rand() * 103)}h${rand() > 0.8 ? 2 : 1}v1h-1Z`),
        i ? '#fff6e5' : '#000',
        `opacity="${opacity}"`,
      ),
    ) +
    '</pattern>'
  )
}

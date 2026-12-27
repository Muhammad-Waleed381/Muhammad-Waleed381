// Capture exactly what a signed-out visitor sees on the public profile.
// Keep a dated snapshot for repeatable, offline builds.
import { writeFileSync } from 'node:fs'
import { setTimeout as wait } from 'node:timers/promises'
const url = 'https://github.com/users/Muhammad-Waleed381/contributions'
async function getCalendar() {
  for (let attempt = 1; ; attempt++) {
    try {
      const response = await fetch(url, {
        headers: { 'Accept-Language': 'en-US', 'User-Agent': 'Muhammad-Waleed381-profile' },
        signal: AbortSignal.timeout(20000),
      })
      if (!response.ok) throw new Error('Calendar fetch failed: ' + response.status)
      return await response.text()
    } catch (error) {
      if (attempt === 3) throw error
      await wait(5000 * attempt)
    }
  }
}
const html = await getCalendar()
const dates = new Map(
  [...html.matchAll(/data-date="([\d-]+)" id="contribution-day-component-([\d-]+)"/g)].map((m) => [
    m[2],
    m[1],
  ]),
)
const days = [...html.matchAll(/for="contribution-day-component-([\d-]+)"[^>]+>(No|\d+) contribution/g)]
  .map((m) => [dates.get(m[1]), Number(m[2]) || 0])
  .sort(([a], [b]) => a.localeCompare(b))
const total = Number(html.match(/([\d,]+)\s+contributions?\s+in the last year/)?.[1].replaceAll(',', ''))
if (
  days.length < 364 ||
  days.length > 371 ||
  days.length !== dates.size ||
  !days.every(([date], i) => Date.parse(date) === Date.parse(days[0][0]) + 86400000 * i) ||
  days.reduce((sum, [, count]) => sum + count, 0) !== total
) {
  throw new Error('Incomplete calendar. The previous snapshot is untouched.')
}
const weeks = []
for (let i = 0; i < days.length; i += 7)
  weeks.push(days.slice(i, i + 7).reduce((s, [, count]) => s + count, 0))
writeFileSync(
  'calendar.json',
  JSON.stringify({ url, from: days[0][0], to: days.at(-1)[0], weeks }, null, 2) + '\n',
)

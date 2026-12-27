# Profile artwork

The profile loads the SVGs in [assets](../assets) directly. CSS inside each illustration handles animation, narrow layouts and reduced motion. The images have no remote dependencies.

## Rebuild

Run these commands in this directory with Node.js 22 or newer.

```sh
npm ci
npm run build
```

The normal build uses the bundled eagle and the saved [calendar](calendar.json). Run `npm run refresh` to fetch GitHub's public calendar, check its totals and redraw just the activity landscape and its text alternative.

## Daily refresh

The [GitHub Actions workflow](../.github/workflows/activity.yml) is scheduled for 01:17 UTC (06:17 in Pakistan) every day on the default branch. For an immediate refresh, choose **Actions → Refresh contribution mountains → Run workflow** on that branch.

The workflow uses GitHub's built-in token with permission to write repository contents. The default branch must allow the workflow to push. It commits only the calendar, activity SVG and README when something changed. A failed or incomplete fetch leaves the published files in place.

## Artwork

- [The cover](cover.mjs) uses [asciify-engine](https://github.com/ayangabryl/asciify-engine) to turn the [GitHub avatar](eagle.jpg) into a character grid. [The renderer](eagle.mjs) maps its colors to the sunset palette.
- [The projects](projects.mjs) use animated SVG paths for the voice waveform, security scan and isometric columns.
- [The medals](achievements.mjs) are original illustrations of the four [GitHub achievements](https://github.com/Muhammad-Waleed381?tab=achievements) displayed on 27 December 2026. Edit the medal list and README text alternative when the badges or tiers change.
- [The landscape](horizon.mjs) plots seven-day contribution totals from the start of the date range. The last point can represent a partial week. The background peaks are decorative.
- [The tool strip](tools.mjs) uses [Simple Icons](https://simpleicons.org). The lettering uses Anton, Space Grotesk, Inter and IBM Plex Mono from [Fontsource](https://fontsource.org), outlined with [OpenType.js](https://opentype.js.org).

# plith.app

Marketing site for [Plith](https://github.com/berkeerdo/Plith), a dynamic island for Windows 11.
Lives at **https://plith.app**.

## Stack

- **Astro 7**, static output, no runtime.
- Plain CSS (component `<style>` blocks plus `src/styles/global.css`), no UI framework.
- Two small TypeScript scripts: the world switch and the frame meter.
- `@astrojs/sitemap` writes `sitemap-index.xml`.

## How the page works

- **Theme worlds** (`src/lib/worlds.ts`): the five worlds with colours copied from each pack's
  `theme.ini` in the app repo. `WorldStyles.astro` turns them into CSS variables and draws each
  world's print; `src/scripts/world-switch.ts` drops a new world from the top edge on one spring
  and remembers the pick in `localStorage`.
- **Copy** lives in `src/content/site.ts`, every visible string in one typed module.
- **Release facts** come from the GitHub API at build time (`src/lib/plith-release.ts`): version,
  setup URL and size. The fallback constant is bumped by hand with each release.
- **Images are the product's own**: theme rasters from `crates/plith-core/themes`, English page
  renders from `docs/design/r7/lang-en`, the icon master and the app's fonts (Public Sans,
  Martian Mono, OFL licences in `public/fonts`).

## Local development

```powershell
npm install
npx astro dev --background   # http://localhost:4321
npm run build                # writes dist/
node scripts/structure-check.mjs
```

## Deployment

A push to `main` runs `.github/workflows/deploy.yml`: build, rsync `dist/` to the origin behind
Cloudflare, then a smoke test over SSH that expects `vX.Y.Z · Free` in the HTML (the footer line
in `Footer.astro`). The workflow also rebuilds every six hours to pick up new releases.

## License

Site source: MIT. Plith itself is MIT too, see the
[main repo](https://github.com/berkeerdo/Plith/blob/main/LICENSE).

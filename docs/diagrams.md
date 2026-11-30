# Diagrams and charts

The site ships **no diagram or chart runtime**. Mermaid diagrams and ECharts
charts are rendered at build time to SVG, committed as artefacts, and served as
plain images. This keeps the client bundle small and the pages fast.

## Commands

```bash
npm run icons      # regenerate the curated Iconify packs and marquee logos
npm run diagrams   # render content/diagrams/*.mmd to public/diagrams/*.svg
npm run charts     # render content/charts/*.json to public/charts/*.svg
```

Run `icons` first. The renderers read `assets/icons/icon-packs.json`.

## Mermaid diagrams

Source: `content/diagrams/<slug>.mmd`
Output: `public/diagrams/<slug>.svg` plus `content/diagrams/manifest.json`

Every diagram must start with two comments:

```
%% title: data-foundation architecture
%% description: One sentence that a screen reader can read.
flowchart LR
  ...
```

`%% description:` is mandatory. Native `accDescr` is not accepted by every
Mermaid parser, so the renderer injects `<title>` and `<desc>` itself.

Icons use Iconify names after `registerIconPacks`: `logos:aws-s3`,
`mdi:database`, `lucide:workflow`. The renderer validates every token against
the curated pack and fails with the offending name. Copy exact names from
[`icon-packs.md`](./diagrams/icon-packs.md).

The product architecture on the product page is a hand-composed SVG
(`components/diagrams/ProductArchitecture.tsx`) so the orchestration and data
governance control plane can be laid out precisely. Mermaid remains the
pipeline capability for article figures; `content/diagrams/pipeline-flow.mmd`
is the reference example.

### Adding a diagram

1. Add `content/diagrams/<slug>.mmd` with the two comments.
2. Use icons from the generated catalog.
3. Run `npm run diagrams`.
4. Reference it with `<FigureDiagram slug="<slug>" caption="..." />`.
5. Run `npm run verify`.

The renderer sets `deterministicIds` and a fixed seed, so an unchanged source
produces a byte-identical SVG. Review SVG diffs in pull requests.

## ECharts charts

Source: `content/charts/<slug>.json`
Output: `public/charts/<slug>.svg` plus `content/charts/manifest.json`

```jsonc
{
  "slug": "readiness-profile",
  "title": "Illustrative readiness profile",
  "description": "Required. The sentence used as the accessible description.",
  "width": 720,
  "height": 460,
  "option": { /* native ECharts setOption payload */ }
}
```

The renderer uses ECharts' server-side renderer
(`echarts.init(null, null, { renderer: 'svg', ssr: true, width, height })` and
`renderToSVGString()`), so no browser is involved. `animation` is forced off.

Reference a chart with `<FigureChart slug="<slug>" caption="..." />`.

Charts must carry real, sourced numbers or be explicitly labelled as
illustrative. The readiness radar uses the six real assessment dimensions and
is labelled "Illustrative profile".

## Troubleshooting

| Symptom | Cause | Fix |
|---|---|---|
| `icon not in pack` | The name is missing from the curated allowlist | Add it to `scripts/generate-icon-packs.mjs`, run `npm run icons` |
| A blank icon tile | Mermaid silently ignores unknown names | The validation should have caught it; re-run `npm run diagrams` |
| SVG differs on every run | A source changed, or `deterministicIds` was disabled | Keep the config in `scripts/render-diagrams.mjs` |
| Browser labels missing in a raster preview | Icon-shaped flowchart labels use `foreignObject` | View the SVG in a browser; the site renders it as an image |
| Playwright cannot launch Chromium on WSL | Missing system libraries | `npm run diagrams` uses `scripts/with-playwright-libs.sh` |
| Chart SVG is empty | `ssr: true` or `width`/`height` missing | Fix the chart spec |
| Text overflows a node | Label too long | Shorten the label or increase the node height |

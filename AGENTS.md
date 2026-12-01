# Prototype Instructions

Run the local server yourself and open the preview in the browser available to this environment. Do not give the user server-start instructions when you can run it.

Before making substantial visual changes, use the Product Design plugin's `get-context` skill when the visual source is unclear or no longer matches the current goal. When the user gives durable prototype-specific design feedback, preferences, or decisions, record them in `AGENTS.md`.

When implementing from a selected generated mock, treat that image as the source of truth for layout, component anatomy, density, spacing, color, typography, visible content, and hierarchy.

Build app UI in `src/`. Keep `.openai/hosting.json`, `worker/index.js`, `scripts/prepare-sites-build.mjs`, and `tests/sites-worker.test.mjs` intact so the same local prototype can be handed to Sites. Before a Sites handoff, run `npm run build` and `npm run test:sites`; the build must leave `dist/client/index.html`, `dist/server/index.js`, and `dist/.openai/hosting.json`.

## ThermaStencil approved direction

The user selected a hybrid of Stencil Atelier and Chamber Editions, shown in docs/visual-directions/stencil-editions-hybrid-v1.png. Preserve warm cream, mocha, dusty rose, lavender, mint and occasional deep teal. Serif editorial headings, original stencil-frame packaging imagery, source-specific cards and a cinematic entry are central. The user specifically requested many animated data visualizations and a cinematic hero. Use Lenis and GSAP; animate actual source/condition relationships. Keep AMB-W02 open; RPT-042 tested AMB-M01 and the old insert IN-A. Fictional data labels and human qualification authority are required. Build the complete planned company and demo experience. No form may falsely claim delivery; no authentication or report upload is connected.

## Selected identity

Use option 01 Stencil T, rebuilt as SVG paths in public/brand. Header uses the mocha horizontal lockup; footer uses the cream lockup. Favicons use the optical small-size cut. Preserve the selected identity and original source/report artwork. Research and concept boards live in docs/. Vercel serves dist/client with vercel.json SPA fallback; keep the existing Sites packaging contract intact.

## Confirmed portfolio publication — 1 December 2026

Only ThermaStencil is in scope. Country Czechia, address Patočkova 2386/85 / 169 00  Praha / CZECHIA, domain thermastencil.com. Publish hello@thermastencil.com as plain disabled/unlinked text. Owner confirmed portfolio funding entries for publication: RedQueen Fund, USD 775,000, announcement date 9 July 2026. Company website: https://redqueenfund.com. Numeric annual price 60000 uses CZK under the owner's country-currency instruction; funding remains USD. The shared announcement must appear above every page hero and link to /news/redqueen-fund-investment. Keep the simulated workflow and actual preview-only forms labeled honestly. Hostinger must be verified live before removing the dedicated Vercel project; preserve all email/verification DNS records.

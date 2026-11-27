# ThermaStencil interactive website preview

A complete local frontend for the ThermaStencil concept, based on the selected Stencil Atelier / Chamber Editions hybrid. The running preview is available at http://localhost:4173 while its development process remains active.

## Included

- Original stencil logo mark, favicon and three original packaging/report assets, with locally bundled DM Serif Display and DM Sans fonts.
- Cinematic hero with masked line reveals, a stencil-scene reveal, sequential source cards, subtle scroll movement, and pause/resume/skip/replay controls.
- Lenis scrolling and GSAP ScrollTrigger section reveals, staggered cards and a desktop evidence chapter that changes with scroll progress.
- Animated ECharts evidence graph, exposure-profile explorer, field matrix and draft-scope view. All are explicitly fictional. Underlying chart data is readable as text or a table.
- Homepage, platform overview, four individual product pages, three buyer/workflow pages, method, pricing, pilot, sources, scorecard, data/review, company, contact, feedback, access and legal-preview pages.
- Two working fictional case workbenches. Source inspection, local decisions, draft-plan assignment, review history, reset and current-state JSON exports work in the browser.
- A separate simulated buyer account, with data permission and commercial prerequisites visibly open.
- Responsive layouts, mobile navigation, keyboard dialog dismissal/focus return and both operating-system and manual reduced-motion support.

## Scope and current limits

This is a verified interactive frontend preview. There is no connected report archive, model inference service, chamber booking, production authentication or external form endpoint. Forms clearly state that no data is sent and never claim a request was received. Sign-in does not collect a password. The frontend is prepared for GitHub and Vercel; deployment and domain connection require the steps in DEPLOYMENT.md.

Demo decisions are stored locally per case. Minimal non-personal interest events are stored in session storage and dispatched as browser custom events; they are not sent to an analytics provider. Form values are not stored. The preview can be reset without changing the fixed fictional sources.

The annual $60,000 price is a hypothesis per validation program, and the paid evaluation is separately quoted. A local annotation or export does not qualify packaging or create an authorized signature.

## Source structure

- src/App.jsx: marketing pages, navigation, motion system, form previews and shared UI.
- src/Demo.jsx: queue, source viewer, reviewer actions and simulated account.
- src/cases.js: the canonical fictional case records.
- src/export-record.js: current-state record generation, including uncertainty and decision history.
- src/Charts.jsx and src/chart-engine.js: lazy-loaded animated charts and accessible underlying data.
- src/data.js: module, workflow, FAQ and market-source content.
- src/analytics.js: browser-local interest events and JSON download helper.
- public/assets: optimized original imagery, brand mark and favicon.
- public/downloads: labeled example export and JSON Schema.
- qa: actual desktop/mobile captures, route audits and browser-generated exports.

## Validation

The production build and four supplied worker/static-hosting tests pass. Three evidence-export regression tests cover rationale preservation after assignment, unresolved conditions, incomplete-source isolation and untouched-case exports. Both actual browser-generated case exports were checked against the JSON Schema.

Browser QA covered 28 linked desktop routes, 24 linked mobile routes, the 820 px tablet layout, hero controls, source inspection, local review/assignment/export/reset, incomplete evidence, pilot form state and reduced motion. Final browser logs had no errors or warnings. See design-qa.md for evidence and remaining limits.

## Maintainer commands

The project uses Node and npm. Install with npm ci. npm run dev starts Vite; the current preview uses port 4173. npm run build emits the static client and retained Sites-compatible worker. npm run test:sites checks the worker contract. Run node --test tests/evidence-export.test.mjs for the record checks.

The .openai directory, worker, packaging script and supplied hosting tests are retained from the Product Design starter. Do not replace them when preparing a later Sites deployment. Vercel is configured in vercel.json to serve dist/client with an SPA fallback. See DEPLOYMENT.md.

## Asset provenance

Packaging scene, insert pair, source folio and original brand mark were generated with the built-in image tool from the selected visual reference. The website uses optimized WebP versions with transparency; generated originals are preserved outside the served public directory. The selected Stencil T logo is original SVG geometry. Horizontal and stacked wordmarks are outlined DM Sans. SVG/ICO/PNG favicons and their optical small-size variant are included in public/brand. No competitor artwork or customer logos are used.

The hero asset brief specified mint/rose/lavender stencil frames, an exploded cold-chain carton and translucent insulation, without text or UI. The insert brief specified old cream and changed rose die-cut components. The source-folio brief specified layered cream evidence sheets and pastel dividers without readable report text. The brand brief specified a simple mocha registration/stencil mark. Product and source labels are actual readable UI.

Fonts are bundled through Fontsource packages. UI icons use the MIT-licensed Phosphor family. Market references are cited in the Sources page; their names do not imply partnership or endorsement.

## Next production work

Connect the approved business contact and form destination, identify the actual operating/legal entity, agree pilot data processing and permissions, configure real authentication if needed, and verify any claimed production capability. Vercel publishing and custom-domain connection follow DEPLOYMENT.md. Do not describe the local fictional preview as a qualified packaging product or a deployed production platform.

## Repository handoff

The repository root is the application root. It includes all source, optimized assets, the SVG logo/favicon kit, downloadable example records, tests, screenshots and QA reports. Supporting research, IA/content and concept boards are archived in docs/. Dependencies and generated build output are ignored. Run npm test for all seven regression/hosting checks. See final-qa.md and release-qa.md for preview QA, and DEPLOYMENT.md for deployment settings.

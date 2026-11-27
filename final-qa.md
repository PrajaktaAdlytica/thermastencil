# ThermaStencil final frontend QA

27 November 2026 — passed for the local concept preview.

## Selected logo delivery

Option 01, Stencil T, rebuilt as original path geometry with a continuous cut and chamfered corners. No raster image is embedded inside any SVG. DM Sans 550 is outlined in the horizontal and stacked lockups; the included SIL OFL license covers the source font. SVG masters require no installed font.

The kit includes four color variants of horizontal logos, stacked logos and standalone marks; a currentColor mark; an optical small-size mark; SVG and multi-resolution ICO favicons; PNG 16/32/48; Apple touch 180; app icons 192/512; manifest and usage notes. Complete archive: public/brand/thermastencil-logo-kit.zip. Visual specimen: /brand/index.html.

The shared header and footer now use the mocha and cream vector lockups respectively. Section motifs use the selected vector mark. All shared marketing, demo, form and auth routes inherit the new assets. HTML metadata references the new favicon/Apple/mask/manifest files. Old PNG brand assets are no longer referenced by the application.

## Browser results

- 27 routes audited at 1280 px and 390 px: one H1, no horizontal document overflow, no failed completed images. See qa/final-desktop-routes.json and qa/final-mobile-routes.json. This sweep checks layout/asset basics; it does not claim every interaction was exercised on every route.
- Homepage visually inspected/captured at 1440 × 1000 and 390 × 844.
- Logo specimen inspected with mocha on cream, reversed cream on plum, standalone colors and actual 16/32/48 px favicon renderings. All specimen images loaded.
- Fixed the discovered product/platform page overflow: translated full-width scroll-reveal sections now clip on the horizontal axis without adding a scroll container.
- Mobile navigation opens and closes with Escape. Keyboard Tab exposes a visible footer-link focus outline.
- Hero animation completes and exposes replay. Manual Reduce motion reveals full still content; Enable motion restores the sequence. OS-preference support remains in implementation, not independently emulated during this pass.
- Mobile CR-014 source inspection → Escape → reasoned context decision → named draft-plan assignment → actual JSON download completed. The context rationale and both open conditions remain in the record. Qualification is not approved. Export validated against the shipped JSON Schema.
- Reset cleared the QA decisions and assignment while retaining fictional sources.
- Pilot form completed with invented values and explicit no-follow-up choice; result stated no information was sent or saved.
- Browser console audit returned no errors or warnings during the final route/flow checks.

## Files and checks

- qa/logo-system-final.jpg
- qa/desktop-home-branded.jpg
- qa/mobile-home-branded.jpg
- qa/desktop-footer-branded.jpg
- qa/mobile-footer-branded.jpg
- qa/mobile-case-branded.jpg
- qa/final-browser-export.json
- Production build passed; 7 evidence/export/hosting checks passed.

## Scope and remaining launch work

This is a local frontend concept preview, not a deployed service. Form delivery, real authentication, data processing, company legal details, domain connection and hosting are not configured or verified. No real packaging qualification is performed. Only the in-app browser was tested. Field performance and cross-browser/device testing remain launch work; the existing lazy chart chunk is about 609 kB uncompressed and the app chunk about 538 kB, so the build retains a bundle-size advisory. No blocking issue remains in the checked preview scope.

# GitHub release preflight

27 November 2026. The application is prepared for the initial main-branch push to PrajaktaAdlytica/thermastencil.

## Passed

- Fresh npm ci installation, all 7 automated checks and npm run build.
- Actual production build served locally with Vite preview and exercised in the in-app browser.
- 27 linked routes at 1440 × 1000 and 390 × 844: one H1, no horizontal overflow, no failed completed images.
- Built source modal opened on mobile; Escape dismissed it; a reviewer context decision and actual example-record download worked.
- The downloaded record validated against the shipped JSON Schema; fictional labels and unresolved conditions were retained.
- Built pilot form completed with invented values and an explicit follow-up choice, with the correct no-transmission result.
- Manual reduced motion showed the complete homepage. Header/footer vector marks and favicon metadata remained correct.
- Browser error/warning log inspection returned no entries.
- Repository content reviewed for common credential patterns: none found; no environment files present. node_modules, dist, local logs and .vercel are excluded.
- Vercel configuration sets Vite, npm ci, npm run build, dist/client and the documented SPA fallback. Build output contains the favicon, brand sheet and complete logo ZIP.

## Evidence

qa/release-desktop-routes.json, qa/release-mobile-routes.json, qa/release-browser-export.json, qa/release-desktop-home.jpg and qa/release-mobile-home.jpg. Earlier source/reviewer/assignment and logo-size observations remain recorded in final-qa.md.

## Known limits

The app and lazy chart bundles still trigger Vite's uncompressed-size advisory; the build succeeds. Cross-browser testing and hosted performance have not been measured. This pass verifies the built frontend locally, not Vercel's live routing or DNS. Follow DEPLOYMENT.md and verify the resulting hosted URL after deployment.

Forms, authentication and evidence processing remain explicit concept previews. No backend, real qualification authority, live request delivery or production account is implied by publishing this frontend.

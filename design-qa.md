# ThermaStencil design and flow QA

final result: passed

Scope: interactive local frontend preview, not production services, deployment or packaging qualification.

## Visual truth and evidence

Selected visual truth: ../visual-directions/stencil-editions-hybrid-v1.png, 1024 × 1536 raster pixels. Its hero occupies approximately the first 474 px. The implementation uses the approved hybrid's editorial serif, warm cream/mocha/rose palette, large stencil packaging assembly, layered source cards, lavender change chapter and teal evidence chapter.

Desktop viewport: 1440 × 1000 CSS px; captured JPEGs are 1440 × 1000 pixels, density 1. Mobile viewport: 390 × 844 CSS px; captured JPEGs are 390 × 844, density 1. A tablet view was checked at 820 × 1024. Temporary browser viewport overrides were cleared after QA.

Full hero comparison: qa/hero-comparison.jpg puts the actual source hero and implementation hero in the same input. The source was cropped to 1024 × 474 and uniformly scaled to 720 × 333. The implementation was cropped to the corresponding 1440 × 760 region and uniformly scaled to 720 × 380. Both share the same width; their different vertical extent is shown without stretching. The working site allows additional space for navigation, controls and readable supporting content.

Focused typography comparison: qa/type-comparison.jpg places corresponding source and implementation headline regions together. This checks the four-line editorial hierarchy, serif character, line height and wrapping. The source and implementation were opened and inspected; the comparison is not inferred from code.

Primary captures:

- qa/desktop-home-initial.jpg: first hero, before spacing/wrapping corrections.
- qa/desktop-home-final.jpg: final settled hero at 1440 px, with headline, packout, source, gap and controls visible.
- qa/mobile-home-final.jpg: 390 px homepage, captured in manual reduced-motion mode with all hero content readable.
- qa/tablet-home.jpg: 820 px layout; no clipped headline lines or horizontal page overflow.
- qa/desktop-case-full.jpg: full working record with local context decision, assigned draft plan and retained gaps.
- qa/mobile-case-full.jpg: the same case and decision at 390 px.
- qa/mobile-source-review.jpg: actual mobile source dialog, with ID, version, dates, source passage and boundaries.
- qa/mobile-incomplete-case.jpg: incomplete case with three unresolved conditions.
- qa/desktop-evidence-map.jpg, qa/desktop-profile.jpg and qa/desktop-coverage-matrix.jpg: working visualization states. The evidence-map gap node was additionally inspected after its final visibility correction at tablet width.

The generated concept is a design target, not a browser capture. Mobile layouts and expanded marketing content follow the approved IA because no separate mobile visual target was supplied.

## Findings and comparison history

1. [P2, fixed] Initial hero height and clipped heading. The first desktop hero was approximately 943 px tall, and the long line “chamber tests cover” clipped at its mask. Recompose the headline into the selected four-line hierarchy and constrain the hero scene independently of the image's intrinsic height. Final hero is 680 px tall at 1440 px, plus the 80 px navigation; the headline and illustration are contained. Post-fix evidence: desktop-home-final.jpg and hero-comparison.jpg.

2. [P2, fixed] Task-critical case values were too small. Initial comparison fields and source metadata used 10–12 px text. Increase field values to 14 px and source metadata to 13 px while keeping small secondary labels distinct. Post-fix evidence: desktop-case-full.jpg, mobile-case-full.jpg and mobile-source-review.jpg. Source passages remain readable at 390 px.

3. [P1, fixed] Assignment could replace the rationale shown for a previous context decision. Preserve each event separately and derive the displayed/exported decision rationale from its corresponding review event. Plan assignment has its own history item. Evidence: regression test and actual exported-CR-014.json; the original context rationale survives the later assignment.

4. [P1, fixed] A graph initialized with one visible node caused a coordinate-system error. Retain the full finite graph layout and reveal nodes through opacity instead of removing all bounding extents. Source-to-field links reveal together; the unmatched warm-profile node becomes visible in the gap chapter. Post-fix evidence: a real rendered canvas, no chart fallback, inspected graph at tablet/desktop widths, and a fresh browser session with no errors or warnings.

5. [P2, fixed] Skip was unavailable during a paused entry, and an imperative timeline change could leave stale controls. Track completion independently from playing state. Pause → Skip now settles all content and exposes Replay, with Skip hidden. Post-fix browser result: replayAvailable true; skipVisible false. Pause/resume/skip/replay were exercised through the UI.

6. [P2, fixed] Percentage grid columns plus gutters could overflow. Replace main percentage/gap combinations with fractional tracks that reserve gutter space. Post-fix evidence: 28 desktop route checks and 24 mobile route checks reported viewport-width page bounds and no failed image loads. The horizontal product gallery remains intentionally contained in its own scroll region.

## Required fidelity surfaces

**Fonts and typography:** DM Serif Display preserves the selected reference's editorial display hierarchy; DM Sans supplies readable UI and body text. Fonts are locally bundled. Hero wraps match the selected four-line composition. Dense source values use the sans family. Small eyebrow and secondary metadata text remain deliberately smaller than body text. Tablet headline measurements found no clipped lines.

**Spacing and layout:** Hero proportions, margins and text/art balance were compared in the combined input. Product cards preserve the stencil dossier shape. The implementation expands the concept into the complete planned page and real controls; added space is intentional. Mobile stacks the workbench in source/finding/review order without requiring horizontal reading.

**Colors and tokens:** Cream, dark mocha, dusty rose, lavender, mint, peach and teal follow the selected palette. Teal marks the evidence chapter; warm surfaces return for review. Status is described in text as well as color. No unrelated gradient or template brand remains. A formal independent WCAG conformance audit was not performed.

**Image quality and assets:** Original generated packaging, insert and report assets match the chosen material/stencil direction and are delivered as transparent optimized WebP. The brand mark/favicon are original PNG assets. Images are contained without stretching; no competitor assets, fake customer portraits or CSS/SVG stand-ins replace the selected illustrations. Phosphor supplies regular UI icons. The actual charts use a data-visualization library rather than decorative image approximations.

**Copy and content:** All four module names are consistent. RPT-042 uses IN-A and AMB-M01; IN-B relevance and AMB-W02 remain open. The incomplete source has 60-hour evidence versus a 72-hour requirement, with missing conditioning and sensor map. All case views and exports identify simulated data. Proposed pricing, pilot scope, data authorization and decision authority remain explicit. No customer reviews, accuracy results or production integrations are fabricated.

## Browser flow verification

- Marketing CTA → fictional queue → CR-014 works.
- Source dialog shows original fictional passage, source version, report date and run date.
- Escape closes the dialog and returns focus to Inspect full source excerpt.
- Local context decision requires source inspection and a rationale.
- Warm-profile assignment requires a fictional owner and rationale; it creates only a pending draft plan.
- Source evidence and both unresolved conditions remain in the exported CR-014 record.
- Actual CR-014 and CR-015 downloads validate against the JSON Schema.
- Incomplete-case Request missing evidence records a local event and sends no message. Three gaps remain unresolved.
- Reset clears local decisions/assignments while retaining the fixed sources.
- Pilot form requires fields and an explicit follow-up choice. Its result states that no information was sent or saved.
- Mobile navigation and product menu lead to the selected module and case.
- Profile selector changes the illustrated profile and uncovered-condition status.
- Condition matrix / Draft test scope controls switch the data visualization.
- Evidence chapter tabs are selectable; the desktop story also advances with scroll. Arrow-key navigation is implemented for these chapter tabs.
- Manual reduced motion reveals all content and removes pinned/spatial sequences. The OS preference is also honored in code; separate OS-level emulation was not performed.
- Charts provide an underlying-data alternative. Source/reviewer information is available outside canvas.

Route evidence: qa/mobile-route-audit.json and qa/desktop-route-audit.json. The final fresh browser session reported no console errors or warnings. Page routing, image loading and overflow checks are not substitutes for the separately exercised core interactions above.

## Build and record checks

- Production build: passed. Static client and retained worker outputs generated.
- Supplied hosting/worker tests: 4 passed.
- Evidence export regression checks: 3 passed.
- Actual browser-generated exports: both JSON Schema validations passed.

No production API, database, identity provider or form service is configured. The verified data path is browser UI → fixed local source/example file → browser-local review state → current-state JSON download. The form has an explicit preview-only boundary.

## Follow-up polish and limits

[P3] The chart engine is lazy-loaded and reduced to used chart types, but its production chunk is approximately 609 kB uncompressed. Initial app code is approximately 535 kB uncompressed. Field performance metrics have not been measured; test real devices and hosting performance before production launch.

[P3] Additional custom motion artwork and a final vector brand master can be developed after this preview review. The current original mark and favicon are usable raster assets at their displayed sizes.

Only the in-app browser was exercised. No cross-browser certification, production security review, load testing, actual packaging validation or domain/deployment verification is implied.

## Implementation checklist

All blocking frontend findings above are fixed and browser-verified. The working preview is left open. Production form/authentication/data processing, legal operator details, GitHub/Vercel publishing and custom-domain setup remain separate launch work.

## Visual refinement — 27 November 2026

Applied the requested refinement across shared marketing surfaces. Added raised card/button hover states, moving action arrows, navigation feedback, source-card depth and hero pointer tilt. Product cards carry distinct line icons inside die-cut stencil plates; section headings carry the original brand mark. Directional reveals vary left/right/up with smaller phone offsets. Pointer listeners and their GSAP tweens are cleaned up on navigation or motion changes.

Material treatments now distinguish warm paper stock, lavender insert sections, teal evidence storytelling, engineering plotting grids on the profile/coverage sections, dotted mint handoff surfaces and the plum footer. The paper texture is an original generated asset, optimized as WebP. No added runtime dependency.

Footer research used the official Linear and Monograph sites for grouped navigation, clear closing actions and legal/accessibility hierarchy: https://linear.app/ and https://monograph.com/. The resulting artwork, palette, wording and layout are ThermaStencil's own. Footer now includes a dedicated evaluation invitation, original source folio, three navigation groups, workspace entry, oversized wordmark and motion/privacy/legal controls.

Browser observations in the in-app browser: 1440 × 1000 and 390 × 844; no horizontal overflow in checked states, all observed images loaded, mobile profile selection changed to the open warm requirement, footer evaluation CTA reached the pilot form, product gallery controls worked in the still state, keyboard Tab reached a product card with a solid focus outline, and the hero entry completed with a replay control. Both manual motion settings were exercised. Console inspection returned no errors or warnings. Hover rules and touch/reduced-motion treatment were also inspected in source; no separate physical mouse/device testing is implied.

Screenshots: qa/desktop-home-refined.jpg, qa/mobile-home-refined.jpg, qa/desktop-products-refined.jpg, qa/desktop-footer-refined.jpg, qa/mobile-footer-refined.jpg. Prior browser flow results above remain the baseline; this pass changed presentation and shared motion, not evidence/reviewer/export rules. Production publishing remains outside this refinement request.

## Selected identity and final audit

Option 01 Stencil T is now delivered as outlined SVG masters and a complete favicon kit. See final-qa.md for the final 27-route desktop/mobile audit, actual browser export validation, screenshots, fixed reveal overflow and remaining launch limits. This supersedes the earlier note that a final vector brand master was still pending.

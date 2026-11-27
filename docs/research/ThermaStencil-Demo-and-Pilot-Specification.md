# ThermaStencil demo and pilot specification

Planning draft · 27 November 2026

The first prototype should demonstrate one narrow decision: an engineer reviews a changed packout against fictional historical reports, inspects a suggested source, identifies an uncovered warm-weather condition and assigns the condition to a draft test plan. A second case remains unresolved because the evidence is incomplete.

This specification preserves the brief's product, commercial, data, acquisition and evaluation requirements. It defines future behavior; no application or website has been built. The sample JSON export and record schema are planning artifacts, not outputs from a working browser demo.

Companions: [Website IA and content](ThermaStencil-Website-IA-and-Content.md), [Research and motion direction](ThermaStencil-Research-and-Motion-Direction.md), [Sample fictional export](ThermaStencil-Sample-Export.json), [Record schema](ThermaStencil-Record-Schema.json).

## Preview boundaries

- Fixed, invented source records. No real report upload, archive connection, external writes, chamber booking or shipment decision.
- Local reviewer choices may be saved in the browser with a clear Reset demo control. If storage is unavailable, retain session state and explain the limitation.
- The source archive stays read-only. A local annotation never modifies the fictional original report.
- Carry **DEMO · SIMULATED DATA** through queue, account, case, source panel, record, print view and exports.
- The validation engineer decides what needs testing and approves qualification through the applicable real process. The demo neither qualifies packaging nor creates an authorized signature.
- Separate evidence status, reviewer status, planning status, qualification status and export status. A successful export is not a successful qualification.

## Canonical synthetic dataset

All names, organizations, source IDs, profiles, dates and activities below are invented. They do not reproduce a vendor's study, licensed standard profile or real organization's records.

### Organizations and people

| Entity | Fictional value | Role |
| --- | --- | --- |
| Buyer organization | StrataVale Packaging | Temperature-controlled packaging supplier. |
| Buyer/champion | Mira Shah | Packaging validation engineering lead; reviewer for CR-014. |
| Program operator | Owen Reed | Validation program manager; proposed test-plan owner. |
| Lab analyst | Lena Ortiz | Reviews source completeness for CR-015. |
| Lab organization | Calder Bench Laboratory | Simulated testing organization; no asserted accreditation. |
| Data owner | Validation archive owner, not yet named | Pilot readiness remains incomplete. |
| Contract signer | To confirm | No simulated funding is represented as real commitment. |

### Main case CR-014

**Title:** Insert revision and warm-weather coverage.

**Packout family:** SV-12. **Previous configuration:** SV12-R03, dated 4 August 2026. **Proposed configuration:** SV12-R04, dated 14 November 2026. **Change request:** CHG-014, dated 14 November 2026.

| Condition | Previous and prior-run condition | Proposed condition | Review interpretation |
| --- | --- | --- | --- |
| Outer carton | BX-12 v2 | BX-12 v2 | Same documented item. |
| Insulation insert | IN-A v1 | IN-B v1 | Changed component; thermal equivalence is not established. |
| Payload | PL-04; 4 kg | PL-04; 4 kg | Identity and mass match the fictional source. |
| Refrigerant | PCM-05; six units | PCM-05; six units | Same stated count/type; relevance still depends on full context. |
| Conditioning | CP-03 v1 | CP-03 v1 | Same procedure reference in this fictional case. |
| Intended payload band | 2–8 °C | 2–8 °C | Same stated requirement. |
| Nominal duration | 72 hours | 72 hours | Same requested duration. |
| Existing chamber profile | AMB-M01 v1 | AMB-M01 v1 and AMB-W02 v1 | Warm profile is an additional condition with no matching run. |

The physical values above are illustrative data, not recommended packaging instructions or a prescribed qualification protocol.

**Source A:** CFG-SV12-R03 v3 · configuration record · 4 August 2026 · sections 2–4. Defines the prior packout and component references.

**Source B:** RPT-042 v1 · fictional chamber report · 18 August 2026 · run RUN-042 on 12 August 2026 · pages 2, 4 and 7. Uses SV12-R03, PL-04, 4 kg and AMB-M01 v1 for 72 hours. It records a pass for its own stated 2–8 °C criteria; that outcome belongs only to the fictional tested configuration and conditions. The demo can show an original excerpt: “Run RUN-042 used configuration SV12-R03 with insert IN-A v1 and payload PL-04, 4 kg.”

**Source C:** CHG-014 v1 · proposed change · 14 November 2026 · section 3. Specifies IN-B v1 in SV12-R04 and requests AMB-W02 v1 in addition to AMB-M01 v1.

**Source D:** REQ-014 v1 · requirements record · 14 November 2026 · section 2. Defines the proposed profile set, duration and intended payload band.

**AI-supported suggestion F-014-A:** “RUN-042 may provide context for PL-04 and AMB-M01 v1. The report uses the previous insert IN-A v1. It does not establish performance of IN-B v1.” Link each matched field to Source B and the insert difference to Sources A/C.

**Unresolved condition G-014-W:** “No matching evidence for AMB-W02 v1 was found in this fictional archive.” State the search scope: the supplied SV-12 demo record set. Do not turn absence in the record set into a claim that no test exists anywhere.

**Additional open condition G-014-I:** “Thermal relevance of the insert change requires engineering assessment.” Never close this merely because the payload, duration and conditioning match.

**Initial reviewer state:** Review required. **Initial planning state:** Not assigned. **Qualification state:** Not qualified by this demo.

### Incomplete case CR-015

**Title:** Conditioning and duration evidence incomplete. **Family:** CB-08. **Previous configuration:** CB08-R01. **Proposed:** CB08-R02. **Reviewer:** Lena Ortiz. **Case date:** 16 November 2026.

**Source:** RPT-061 v1 · fictional historical report · 28 September 2026 · pages 2 and 5. Documents a 60-hour run. The conditioning procedure and sensor map are missing from the available source.

**Proposed requirement:** REQ-015 v1 · 16 November 2026 · section 2. Requests a 72-hour exposure and a defined conditioning procedure CP-06 v1.

**Suggestion:** The report may help identify the previous configuration, but the available evidence is insufficient to assess the proposed requirement.

**Open items:** 60-hour evidence versus 72-hour requirement; missing conditioning reference; unavailable sensor map. The reviewer can inspect the source, request missing evidence or leave the assessment open. The default walkthrough does not resolve these gaps. Export retains all of them.

## Workbench information architecture

### Demo queue

Show exactly two cases with family, proposed change, responsible reviewer, status, source-date summary and next action. Filters: All, Review required, Evidence incomplete. Search is limited to the synthetic dataset. Every empty state explains what was searched and offers Reset filters.

### Desktop case view

At a 1440 px design width, organize the screen into a compact navigation rail, a case header and three substantial working areas:

1. Configuration and requirements comparison.
2. Evidence/source panel with readable report reference, version, date and passage locator.
3. Reviewer panel with suggested finding, unresolved gaps, owner, rationale and action.

A lower record section contains decision history, linked draft plan and export status. Do not shrink the source text to fit all content into an attractive miniature. Vertical continuation is acceptable; the evidence and action must remain clearly related.

Header: CR-014, packout family, Rev 03 → Rev 04, reviewer, status and DEMO · SIMULATED DATA. Secondary controls: Reset demo, Export example record, Back to queue. Keep exports labeled before download.

Tabs or anchors: Change, Evidence, Open conditions, Review history. Direct links should open the intended case and state without requiring an animation to finish.

### Mobile case view

At 390 px, present the case summary, configuration diff, finding, source, open items, reviewer action and history in that reading order. Use stacked labeled field rows rather than a shrunken desktop table. An “Inspect source” control opens an accessible full-screen source view; closing it returns focus to the initiating control.

A compact sticky action area may link to Review decision while preserving scroll space. It must not cover the last record row or conflict with the browser keyboard. Source ID, date, status and demo label remain visible and legible. Horizontal scrolling is not required to read evidence.

### Essential controls

| Control | Behavior | Visible result |
| --- | --- | --- |
| Inspect configuration | Shows the fixed old/proposed field values. | Changed insert is explicit in text and styling. |
| Inspect source | Opens RPT-042 at the relevant excerpt. | Report ID, report date, run date, version and locator shown. |
| Why suggested? | Displays matched fields and differences, with source links. | Payload match remains separate from the insert mismatch. |
| Use as context | Requires a short rationale and retains qualification boundary. | F-014-A becomes Context recorded locally; open gaps remain. |
| Challenge suggestion | Captures local rationale. | Finding is Challenged; source remains unchanged. |
| Leave open | Preserves the unresolved state, with optional rationale. | No false completion indicator. |
| Assign warm condition | Selects the fictional test owner and requires rationale. | G-014-W links to draft plan TP-014; condition stays open pending testing. |
| Request missing evidence | Available in CR-015. Records a local request only. | Awaiting evidence; no actual email sent. |
| Export example record | Downloads a labeled current-state snapshot. | Exported snapshot status; no approval or qualification change. |
| Reset demo | Returns local state to initial values after an appropriate clear notice. | Original fixed sources and initial review states restored. |

No “Approve qualification” button appears in the preview. “Approve finding” is also avoided because it can blur the boundary; use the more precise “Use as context.”

## Walkthrough state sequence

1. Visitor opens CR-014 from the homepage or demo queue. The first view shows the insert change and two open conditions.
2. Visitor opens RPT-042. The source explicitly identifies the old insert, matching payload and tested profile.
3. Visitor opens Why suggested? Matched conditions and differences are explained without a made-up confidence percentage.
4. Visitor records “Use as context” with a rationale. The record adds a local, simulated decision event.
5. Visitor selects G-014-W and assigns it to Owen Reed in draft plan TP-014. The plan is Draft, approval Pending, chamber Not booked and test Not executed.
6. The review summary retains G-014-I and G-014-W as unresolved. The plan assignment is a next action, not evidence that either gap is closed.
7. Visitor exports a snapshot. The exported record includes original sources, dates, suggested finding, local reviewer decision, unresolved conditions and pending approval state.
8. A context-aware CTA offers “Discuss this workflow for your packout family,” leading to the pilot form with module preselected. No case text or reviewer rationale is transmitted.
9. Visitor can open CR-015, inspect missing values and leave it unresolved. The export remains useful despite the incomplete state.

The app may guide steps, but controls must also work in another order. Resetting and switching cases must not accidentally transfer one case's decisions into another.

## Sample export and record schema

The companion JSON export illustrates the state after a local context decision and a draft-plan assignment. It is a hand-authored example. The schema defines the record structure; it does not establish a production API or validated data model.

Minimum record groups:

| Group | Required information |
| --- | --- |
| Identity | Record ID, case ID, module, fictional-data label, creation/version date. |
| Configuration | Family, prior/proposed version, changed fields and requirements reference. |
| Source evidence | Source ID, document kind, source date/version, locator, access/suitability state and relevant fields. |
| Proposed finding | Text, matched conditions, differences, unknowns and supporting source references. |
| Unresolved conditions | Gap ID, condition, why unresolved, owner, next action and status. |
| Review | Assigned reviewer, reviewer role, local decision, rationale and timestamp. |
| History | Event, actor, time and scope of change; simulated designation. |
| Plan handoff | Draft plan ID, condition IDs, owner, approval state, chamber booking and execution state. |
| Export | Snapshot time, format, status and retained unresolved/qualification state. |

Proposed later formats: printable PDF/HTML for human review, structured JSON for transfer. A future PDF must have the demo label on every page and be visually verified. Do not imply the planning JSON is a physical test report or a signed record.

## Separate simulated CRM account

Place this behind “View simulated buyer account,” separate from the engineering case. It explains evaluation readiness rather than masquerading as the product's core engineering dashboard.

**Account:** StrataVale Packaging · fictional. **Buyer role:** packaging validation engineering lead. **Champion:** Mira Shah. **Operator:** Owen Reed. **Proposed pilot:** Test Coverage Review for SV-12. **Permission:** Not authorized for real data. **Baseline:** Current engineer-led review; timing/scoring not yet established. **Proposed scope:** One completed family, later results held back. **Quote:** Not issued. **Signed scope:** Not signed. **Success threshold:** To agree. **Contract signer/renewal owner:** To confirm. **Next commercial action:** Discuss scope with budget owner and request data-owner authorization.

Simulated activity examples: “18 Nov 2026 — Fictional discovery note added”; “20 Nov 2026 — Example source inventory drafted”; “27 Nov 2026 — Evaluation prerequisites remain open.” Display the demo label above the activity feed. Do not create a fictitious funded pilot, approval, message or sales outcome.

## Pilot intake and consent

### First-step fields

Required: work email, organization, role, pilot interest. Optional: name and short description of the packaging change. Pilot interest options: Explore a paid replay, Discuss records and scope, Share workflow feedback, Lab collaboration.

Follow-up choice is explicit and not preselected: “Contact me about this evaluation request” or “Do not contact me; I am exploring.” Any broader marketing subscription is separate and unchecked. Do not require optional marketing consent to submit a request.

### Scope details

Ask progressively, or allow “Not yet confirmed”:

- Organization type: packaging supplier, pharmaceutical distributor, test lab or other.
- Packout family and proposed modification, described without confidential data.
- Current review workflow and record formats.
- Availability of approved past reports, configuration versions and procedures.
- Data permission state: authorized, authorization pending, not yet discussed.
- Named data owner and integration owner, if known; contact details are not required in the public form.
- Named reviewer and test owner, or roles to confirm.
- Budget owner and proposed scope; signer and renewal owner status.
- Preferred timing; pilot quote and signed scope state.

Beside the form, keep **Module: Test Coverage Review**, **Scope: one packout family**, **Pilot price: separately quoted**, **Annual license: $60,000 hypothesis per validation program**, **Data access: subject to authorization**.

Do not accept report uploads at this stage. Agree record transfer, rights, retention, processing and suitability before representative data is shared.

### Form states

Design idle, focused, validation error, submitting, confirmed receipt, delivery failure and preview-only states. A real endpoint must persist the request or return a confirmed destination receipt before showing success. Preserve entered values after a retryable failure. Do not promise a response time until an operating team can meet it.

Qualified request definition for the proposed campaign: target buyer role or direct referral, relevant packout decision, explicit follow-up permission and willingness to discuss scope. Record data authorization and funding separately; neither is assumed from an email submission.

## Evaluation protocol and scorecard

The buyer selects one completed packout family. An authorized owner prepares the earlier record set and withholds later results. The reviewer and comparison team agree the baseline, scoring rules, adverse outcomes and proceeding thresholds before the replay. Protect the holdback from model context and record any accidental exposure as a protocol deviation.

Use comparable tasks for the current process and the proposed workflow. Define whether time includes source preparation, corrections, review and handoff. Record reviewer involvement so a faster unreviewed draft is not compared with a completed baseline assessment.

| Measure | Operational definition | Baseline | Proposed workflow | Decision rule |
| --- | --- | --- | --- | --- |
| Time to engineer-reviewed draft | Elapsed working time through the agreed review milestone, with included/excluded work defined. | Measure in replay. | Measure in replay. | Agree target before work. |
| Missed out-of-range conditions | Relevant conditions outside the supporting evidence that the assessment failed to flag. Severity classified by reviewer. | Score on holdback. | Score on holdback. | Agree critical-failure rule; do not trade safety-relevant misses for speed. |
| Reviewer agreement | Agreement with the adjudicated assessment on evidence relevance and open conditions; define denominator and disagreements. | Establish with named reviewer. | Record with same rules. | Agree minimum and adjudication process. |
| Unsupported suggestions | Findings without adequate source support or with a material configuration/profile mismatch hidden. | Record if applicable. | Record and classify. | Agree allowable error and correction requirements. |
| Source traceability | Ability to locate the exact support and verify extraction. | Record effort/completeness. | Record effort/completeness. | Agree required fields and material-gap handling. |
| Implementation effort | Record preparation, extraction correction, reviewer training and handoff work. | Document current effort. | Document pilot effort. | Decide whether recurring use is practical. |
| Commercial fit | Budget owner willingness, quoted scope, renewal owner and implementation burden. | Buyer interview. | Buyer review after replay. | Explicit proceed, revise or stop decision. |

Adverse outcomes to track: false applicability, overlooked change, lost source/version, unsupported closure, accidental authority overstatement, holdback leakage and export status mismatch. An incomplete evidence set can produce an appropriate unresolved result; do not score forced closure as success.

**Decision gate:** Move beyond the public preview only when a budget owner funds the evaluation, a data owner authorizes representative records and a named reviewer accepts the comparison protocol. Expansion follows the measured review and a separate scope decision.

## Analytics and traffic experiments

Track interest without sending case records, report contents, free text, emails, names or organizations to analytics. Use a dedicated form destination for personal details, with actual privacy practices documented before launch.

| Event | Trigger | Allowed minimal properties |
| --- | --- | --- |
| offer_view | Module page genuinely enters the view. | Fixed module slug, page type. |
| demo_start | Visitor intentionally opens a fictional case. | Entry location, fixed scenario kind. |
| source_inspect | Visitor opens a demo source. | Scenario kind, source-panel type; no source contents. |
| reviewer_interaction | A local review action is completed. | Action category only; no rationale or actor details. |
| sample_export | Successful local example download. | Format, fixed scenario kind; no record payload. |
| pilot_cta | Pilot CTA is selected. | Entry page and fixed CTA location. |
| pilot_request_received | A real request endpoint confirms receipt. | Anonymous event identifier and form version. |
| qualified_request | Actual commercial review marks qualification. | Anonymous request token and qualification category; details stay in CRM. |

Do not emit receipt or qualified-request events for the simulated CRM or unconnected forms. Avoid URL parameters containing work email or free text. Keep campaign attribution separate from consent and spending records. Use minimal event deduplication; do not count autoplay or scroll-driven visual changes as deliberate demo starts.

### Proposed acquisition tests

**Audience:** Validation leads at cold-chain packaging suppliers, distributors and packaging test labs. The lab channel is an expansion hypothesis, not an established partnership network.

**Variant A:** “See what prior chamber tests cover when a packout changes.” Supporting line: “Inspect a fictional insert-change case and the warm-weather condition that stays open.” CTA: Explore the example.

**Variant B:** “Would this evidence assessment support your next test decision?” Supporting line: “Review an annotated Test Coverage Review record, then compare the proposed workflow with a past case.” CTA: Inspect the annotated record.

LinkedIn content: a short teardown of CR-014 showing the change, source, gap and reviewer action. Invite the workflow owner to compare it with the current process. Use the same demo labeling in screenshots and document previews. No invented accuracy or time-saving claims.

Measure qualified meetings, data permission progress and paid evaluation interest. Record ad spend and consent separately. No ads, outreach or account creation are authorized by this planning task.

## Commercial and expansion hypotheses

Current price hypothesis: $60,000 annually per supplier/distributor validation program. A paid evaluation is quoted separately. Confirm the actual budget owner, scope signer and renewal decision owner during discovery. Do not infer that the engineering champion can sign.

At that assumed price, 17 equivalent annual customers would produce $1,020,000 ARR. This is arithmetic, not a forecast; reachable buyers, price acceptance, renewal, services burden and implementation effort remain to be tested. Keep this in internal planning, not the homepage.

Potential expansion: packaging test labs introduce the workflow; configuration-to-test histories support recurring review as packaging and distribution conditions change. Potential strategic-buyer categories for later research: packaging validation, lab software and cold-chain providers. No company acquisition interest is established.

## Domain and portfolio distinction

The brief reported no registry record for thermastencil.com on 24 November 2026. A direct request to the [Verisign .com RDAP endpoint](https://rdap.verisign.com/com/v1/domain/thermastencil.com) on 27 November 2026 returned HTTP 404 with an empty body. This does not guarantee registrar availability or trademark clearance. Recheck before purchase; trademark clearance remains pending. No domain was registered or connected.

Original portfolio references from the supplied brief: B33 and Routeza. The intended distinction is packaging configuration evidence before dispatch, while Routeza includes cold-chain vehicle constraints. Do not publish this as a researched competitor comparison or imply common ownership unless supplied and approved.

## Capture requirements for the future build

No ThermaStencil screenshot exists yet. Capture a real browser rendering after the prototype works; do not insert a generated mockup as a verified screenshot.

Required desktop set at 1440 px width: full CR-014 record capture; a focused source-and-review capture with ID, dates, unresolved condition and action readable; CR-015 showing incomplete evidence. Required mobile set at 390 px width: full CR-014 record and a focused source/reviewer view; verify the same decision and status as desktop. A full-page image may be taller than the viewport, but the proof must not depend on unreadably reducing it to one screen.

Capture the main record after the local context decision and draft-plan assignment so the example export can be compared with the visible state. Also retain an initial-state capture and one reduced-motion view. Document viewport, browser, route, demo state and capture date. Re-open each image to inspect it. Suggested later names: desktop-case-record, desktop-source-review, mobile-case-record, mobile-source-review, incomplete-case and reduced-motion-case.

## Future implementation and QA

Branding first: original logo, identity, favicon, colors and typography. Approve the visual territory; design the two cases and their states; create wireframes; compose distinct page heroes and section visuals; then build. Use the prior website quality feedback as a craft bar, not a template to copy.

Verify the complete path: homepage → module → demo → source → local decision → plan handoff → export → pilot intake. Validate the alternate incomplete case, reset, refresh, direct links, filter empty states, delivery errors and unavailable storage. No form should claim delivery without evidence.

Keyboard and mobile checks: complete menu, tabs, source viewer, forms and export without a pointer; clear focus and focus return; Escape closes dialogs; visible field labels; suitable tap targets; text zoom and reflow; non-color status text; reduced motion; no horizontally clipped evidence. Verify actual contrast after brand tokens are selected.

Content checks: exact four module names; consistent synthetic IDs/dates/configurations; separate report/run dates; visible sources and unresolved state; no automatic approval; annual price labeled hypothesis; quoted pilot separated; proposed product availability; no unsupported claims. Remove template logos, “Edit with Lovable,” default favicons and unrelated third-party branding.

Launch sequence for a later authorized build: research → branding → logo/favicon → website → template cleanup → polish → QA → GitHub → Vercel → custom domain → final review. Verify real form destinations, actual privacy/terms details, contact channels and deployment access before describing the site as production-ready. Backend authentication may be deferred, but its presentation must remain complete and truthful.

## Future Notion tracking fields

Buyer; named operator; integration owner; pilot module; data permission; baseline; success threshold; pilot quote; signed scope; decision; source links and rights; demo URL; screenshot verification; next action. Add signer, renewal owner and review protocol reference where useful. No Notion database has been created in this task.

## Brief coverage and publication map

| Brief requirement | Planned location or artifact |
| --- | --- |
| Hero, tagline, buyer and pilot CTA | Homepage hero, Pilot and Test Coverage Review page. |
| Manufacturing/logistics and packaging-engineering focus | Positioning, About and three Solutions pages. |
| Company logo, identity, favicon, color and typography | Three territories and branding gate in research file; assets follow direction selection. |
| Problem, solution, all four offers and their relationship | Homepage sections 4–6, Platform and four complete module pages. |
| Dashboard, case, source view and AI explanation | Homepage sections 7–8, How it works and demo case routes. |
| Synthetic insert change, comparable run and unmatched warm profile | CR-014 canonical dataset and workbench. |
| Second incomplete case | CR-015; deliberate unresolved default and export behavior. |
| Source reference, date/version, finding, gap, reviewer, decision, export | Schema, sample export, case header and record panels. |
| Local reviewer decision and explicit next action | Use as context, Leave open and Assign to draft plan controls. |
| Qualification remains with authorized staff and physical tests | Product copy, Data and review, case labels, exports and action rules. |
| Separate CRM buyer simulation | /demo/buyer-account and readiness specification. |
| Scope, proposed pricing and access visible in intake | Pilot page and form side panel. |
| $60,000 annual hypothesis and separately quoted paid evaluation | Homepage, Pricing, Pilot and internal commercial notes. |
| Research context and fair competitor/substitute comparison | Research file, Sources page and evaluation baseline. |
| Pilot replay, holdback, baseline, missed conditions and agreement | Evaluation protocol and scorecard. |
| Budget owner, data owner, named reviewer and decision gate | Pilot prerequisites and protocol. |
| Buyer, users, program operator and permissions | Audience map, Data and review and CRM. |
| Acquisition through suppliers/labs and recurring expansion | Campaign and commercial hypotheses; corresponding Solutions CTAs. |
| LinkedIn teardown and two ad messages | Proposed acquisition tests, retained for later execution. |
| Qualified meetings, permission, paid interest, spend and consent | Analytics and campaign measurement plan. |
| $1 million arithmetic and strategic buyer category | Internal commercial hypotheses; not presented as public proof. |
| Domain, trademark status, B33 and Routeza distinction | Domain and portfolio section with current RDAP response. |
| Demo/pilot interest tracking without case or personal data | Event specification and separate intake destination. |
| Work email, role, organization, interest and explicit follow-up | Intake fields and consent choices. |
| Reviews and feedback | Honest engineering-feedback homepage section and /feedback; future consented reviews only. |
| Product screenshots at 1440 and 390 px | Future real-browser capture protocol; not fabricated in this stage. |
| Original illustrations, UI/copy and permitted sample inputs | Research asset direction, invented dataset and rights checks. |
| Contact, privacy, sources, complete auth and footer | Website IA and separate-page content. |
| No generic templates, weak polish or template branding | Brand gate, motion rules and future QA. |
| Tracking fields for later Notion work | Future field list; no external write performed. |
| All standard production deployment steps | Future launch sequence; no deployment implied. |
| Research limits and concept-stage status | Public stage labels, source/claim rules and scoped commercial wording. |

## Definition of done for each stage

**Planning is complete when:** module scopes, IA, homepage and separate-page content, two cases, evidence view, review action, schema/example export, pilot ask, baseline, scorecard, analytics and design direction options are defined. Reconcile the missing uploaded Markdown file before final approval.

**Demo is ready to present when:** the source inspection, local decision, unresolved state, plan handoff, reset and fictional export work end to end in a real browser, with matching desktop/mobile captures and keyboard operation.

**A production website is ready when:** approved branding and complete pages are implemented, forms and stated features behave truthfully, QA passes, GitHub/Vercel deployment and the domain are verified, and real business/legal details are in place. This planning task stops before that build stage.

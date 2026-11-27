export function decisionRationale(state) {
  return (
    state.history.filter((h) => h.event === state.decision).at(-1)?.rationale ||
    state.rationale ||
    ""
  );
}
export function buildRecord(c, state, base, now = new Date().toISOString()) {
  const incomplete = c.id === "CR-015";
  const findingId = incomplete ? "F-015-A" : "F-014-A";
  const note = decisionRationale(state);
  const event = state.history.filter((h) => h.event === state.decision).at(-1);
  const review = {
    assigned_reviewer: `${c.reviewer} (fictional)`,
    reviewer_role: incomplete
      ? "Test lab analyst"
      : "Packaging validation engineering lead",
    authority: "Simulated local preview only; no authorized signature.",
    review_status: incomplete ? "awaiting_evidence" : "review_incomplete",
    decisions: state.decision
      ? [
          {
            finding_id: findingId,
            decision: state.decision,
            rationale: note || "Assessment remains open.",
            timestamp: event?.timestamp || now,
            simulation: true,
          },
        ]
      : [],
  };
  let out;
  if (!incomplete) {
    out = {
      ...base,
      record_id: `LOCAL-${c.id}`,
      artifact_origin: "Exported from the working fictional browser preview.",
      review,
      history: state.history,
      findings: base.findings.map((f) => ({
        ...f,
        status:
          state.decision === "use_as_context"
            ? "context_recorded_locally"
            : state.decision === "challenge"
              ? "challenged"
              : "left_open",
      })),
      unresolved_conditions: base.unresolved_conditions.map((g) => ({
        ...g,
        owner:
          g.gap_id === "G-014-W"
            ? state.assigned
              ? state.owner
              : null
            : g.owner,
        next_action:
          g.gap_id === "G-014-W" && !state.assigned
            ? "Reviewer to determine next action."
            : g.next_action,
        linked_plan_id:
          g.gap_id === "G-014-W" ? (state.assigned ? "TP-014" : null) : null,
      })),
      plan_handoff: state.assigned
        ? { ...base.plan_handoff, owner: state.owner }
        : null,
    };
  } else {
    out = {
      schema_version: "1.0",
      record_id: "LOCAL-CR-015",
      module: "Test Coverage Review",
      data_label: "DEMO · SIMULATED DATA",
      simulation: true,
      artifact_origin: "Exported from the working fictional browser preview.",
      case_id: c.id,
      title: c.title,
      organization: "Calder Bench Laboratory (fictional)",
      case_date: "2026-11-16",
      configuration: {
        family: "CB-08",
        prior_version: "CB08-R01",
        proposed_version: "CB08-R02",
        change_reference: "REQ-015",
        requirements_reference: "REQ-015",
        changed_fields: [
          { field: "duration_hours", prior: "60", proposed: "72" },
          {
            field: "conditioning",
            prior: "Not documented",
            proposed: "CP-06 v1",
          },
        ],
        payload: {
          reference: "Not documented in the available source",
          mass_kg: null,
        },
        intended_payload_band_c: { minimum: null, maximum: null },
        requested_duration_hours: 72,
        conditioning_reference: null,
        required_profiles: [],
        instruction_status:
          "Fictional preview only. Undocumented payload and temperature limits remain unknown.",
      },
      sources: [
        {
          source_id: "RPT-061",
          source_kind: "fictional_historical_report",
          source_date: "2026-09-28",
          version: "v1",
          locator: "Pages 2 and 5",
          run_date: null,
          record_set_status: "fixed_synthetic_preview_source",
          summary:
            "Prior run lasted 60 hours; conditioning and sensor map are unavailable.",
        },
        {
          source_id: "REQ-015",
          source_kind: "fictional_requirements_record",
          source_date: "2026-11-16",
          version: "v1",
          locator: "Section 2",
          run_date: null,
          record_set_status: "fixed_synthetic_preview_source",
          summary: "Requests 72 hours and conditioning procedure CP-06 v1.",
        },
      ],
      findings: [
        {
          finding_id: findingId,
          proposed_finding: c.suggestion,
          source_references: ["RPT-061", "REQ-015"],
          matched_conditions: [],
          differences: ["60-hour run versus 72-hour requirement."],
          unknowns: [
            "Conditioning procedure",
            "Sensor map",
            "Payload details and acceptance limits not documented in the available source.",
          ],
          status: "left_open",
        },
      ],
      unresolved_conditions: c.gaps.map((g) => ({
        gap_id: g.id,
        condition: g.title,
        reason: g.reason,
        search_scope: "Fixed synthetic CB-08 preview archive only.",
        source_references: ["RPT-061", "REQ-015"],
        owner: "Lena Ortiz (fictional)",
        next_action: g.action,
        status: "awaiting_evidence",
        linked_plan_id: null,
      })),
      review,
      history: state.history,
      plan_handoff: null,
      qualification_status: "not_qualified_by_demo",
      approval_status: "not_an_authorized_approval",
    };
  }
  out.history = state.history.map((h) => ({
    event: h.event,
    actor: h.actor,
    timestamp: h.timestamp,
    scope:
      h.rationale || "Local preview action; unresolved conditions retained.",
    simulation: true,
  }));
  out.export = {
    format: "json",
    status: "local_snapshot_exported",
    snapshot_at: now,
    unresolved_conditions_retained: true,
    notice:
      "DEMO · SIMULATED DATA. Example evidence record; not a qualification approval or physical test report.",
  };
  return out;
}

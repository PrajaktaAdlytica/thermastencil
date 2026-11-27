import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import Ajv from "ajv/dist/2020.js";
import addFormats from "ajv-formats";
import { caseInfo } from "../src/cases.js";
import { buildRecord } from "../src/export-record.js";
const base = JSON.parse(
  fs.readFileSync(
    new URL("../public/downloads/example-record.json", import.meta.url),
  ),
);
const schema = JSON.parse(
  fs.readFileSync(
    new URL("../public/downloads/record-schema.json", import.meta.url),
  ),
);
const ajv = new Ajv({ strict: false });
addFormats(ajv);
const validate = ajv.compile(schema);
const initial = {
  version: 1,
  decision: "",
  rationale: "",
  assigned: false,
  owner: "",
  history: [],
};
const now = "2026-11-27T12:30:00Z";
test("original review rationale survives a later plan assignment; both gaps remain open", () => {
  const state = {
    ...initial,
    decision: "use_as_context",
    assigned: true,
    owner: "Owen Reed (fictional)",
    rationale: "assignment note",
    history: [
      {
        event: "use_as_context",
        actor: "Mira Shah (fictional)",
        timestamp: "2026-11-27T12:10:00Z",
        rationale: "Prior payload context only.",
        simulation: true,
      },
      {
        event: "assign",
        actor: "Mira Shah (fictional)",
        timestamp: "2026-11-27T12:20:00Z",
        rationale: "Assign unsupported warm profile.",
        simulation: true,
      },
    ],
  };
  const record = buildRecord(caseInfo["CR-014"], state, base, now);
  assert.equal(validate(record), true, JSON.stringify(validate.errors));
  assert.equal(
    record.review.decisions[0].rationale,
    "Prior payload context only.",
  );
  assert.equal(record.unresolved_conditions.length, 2);
  assert.ok(
    record.unresolved_conditions.every((g) => g.status.startsWith("open")),
  );
  assert.equal(record.plan_handoff.approval_status, "pending");
  assert.equal(record.plan_handoff.execution_status, "not_executed");
  assert.equal(record.qualification_status, "not_qualified_by_demo");
});
test("incomplete case exports only its own sources and retains missing evidence", () => {
  const record = buildRecord(
    caseInfo["CR-015"],
    {
      ...initial,
      decision: "request_evidence",
      history: [
        {
          event: "request_evidence",
          actor: "Lena Ortiz (fictional)",
          timestamp: now,
          rationale: "Request missing source detail.",
          simulation: true,
        },
      ],
    },
    base,
    now,
  );
  assert.equal(validate(record), true, JSON.stringify(validate.errors));
  assert.deepEqual(
    record.sources.map((s) => s.source_id),
    ["RPT-061", "REQ-015"],
  );
  assert.equal(record.unresolved_conditions.length, 3);
  assert.equal(record.configuration.payload.mass_kg, null);
  assert.equal(record.configuration.intended_payload_band_c.minimum, null);
  assert.equal(record.plan_handoff, null);
  assert.equal(record.export.unresolved_conditions_retained, true);
  assert.ok(!JSON.stringify(record).includes("RPT-042"));
});
test("an untouched case exports without invented decisions or plan assignments", () => {
  const record = buildRecord(caseInfo["CR-014"], initial, base, now);
  assert.equal(validate(record), true, JSON.stringify(validate.errors));
  assert.equal(record.review.decisions.length, 0);
  assert.equal(record.plan_handoff, null);
  assert.equal(record.unresolved_conditions[0].owner, null);
});

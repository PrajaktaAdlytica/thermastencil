const allowed = new Set([
  "offer_view",
  "demo_start",
  "source_inspect",
  "reviewer_interaction",
  "sample_export",
  "pilot_cta",
]);
export function track(name, properties = {}) {
  if (!allowed.has(name)) return;
  const safe = {};
  for (const key of ["module", "entry", "scenario", "action", "format"])
    if (typeof properties[key] === "string")
      safe[key] = properties[key].slice(0, 70);
  try {
    const events = JSON.parse(sessionStorage.getItem("ts-events") || "[]");
    sessionStorage.setItem(
      "ts-events",
      JSON.stringify([
        ...events.slice(-99),
        { name, properties: safe, at: Date.now() },
      ]),
    );
  } catch {}
  window.dispatchEvent(
    new CustomEvent("thermastencil:interest", {
      detail: { name, properties: safe },
    }),
  );
}
export function downloadRecord(
  record,
  filename = "ThermaStencil-fictional-record.json",
) {
  const url = URL.createObjectURL(
    new Blob([JSON.stringify(record, null, 2)], { type: "application/json" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
  track("sample_export", {
    format: "json",
    scenario: record.case_id === "CR-015" ? "incomplete" : "insert-change",
  });
}

export const caseInfo = {
  "CR-014": {
    id: "CR-014",
    title: "Insert revision & warm-weather coverage",
    family: "SV-12",
    previous: "SV12-R03",
    proposed: "SV12-R04",
    reviewer: "Mira Shah",
    date: "14. 11. 2026",
    source: "RPT-042",
    sourceDate: "18. 8. 2026",
    sourceISO: "2026-08-18",
    sourceKind: "Fictional chamber report",
    locator: "Pages 2, 4 and 7",
    run: "RUN-042",
    runDate: "12. 8. 2026",
    status: "Review required",
    description:
      "One insert changed. The payload matches the prior run; the warm profile has no matching evidence.",
    suggestion:
      "RUN-042 may provide context for payload PL-04 and AMB-M01. It used the previous insert IN-A and does not establish performance of IN-B.",
    gaps: [
      {
        id: "G-014-W",
        title: "AMB-W02 · Warm profile",
        reason: "No matching run in the supplied SV-12 fictional archive.",
        action: "Prepare a draft test scope.",
      },
      {
        id: "G-014-I",
        title: "Insert IN-B · Thermal relevance",
        reason:
          "A matching payload does not establish the thermal relevance of the changed insert.",
        action: "Engineering assessment required.",
      },
    ],
    rows: [
      ["Carton", "BX-12 v2", "BX-12 v2", "Same"],
      ["Insert", "IN-A v1", "IN-B v1", "Changed"],
      ["Payload", "PL-04 · 4 kg", "PL-04 · 4 kg", "Same"],
      ["Refrigerant", "PCM-05 · six units", "PCM-05 · six units", "Same"],
      ["Conditioning", "CP-03 v1", "CP-03 v1", "Same"],
      ["Duration", "72 hours", "72 hours", "Same"],
      ["Profile", "AMB-M01 v1", "AMB-M01 + AMB-W02", "Additional condition"],
    ],
  },
  "CR-015": {
    id: "CR-015",
    title: "Conditioning & duration evidence incomplete",
    family: "CB-08",
    previous: "CB08-R01",
    proposed: "CB08-R02",
    reviewer: "Lena Ortiz",
    date: "16. 11. 2026",
    source: "RPT-061",
    sourceDate: "28. 9. 2026",
    sourceISO: "2026-09-28",
    sourceKind: "Fictional historical report",
    locator: "Pages 2 and 5",
    run: "RUN-061",
    runDate: "Not available",
    status: "Evidence incomplete",
    description:
      "The historical run lasted 60 hours. The requirement is 72 hours, and critical source details are missing.",
    suggestion:
      "The source helps identify the prior configuration, but the available evidence is insufficient to assess the proposed requirement.",
    gaps: [
      {
        id: "G-015-D",
        title: "Duration · 60 vs 72 hours",
        reason: "The available report does not cover the requested duration.",
        action: "Reviewer to determine the additional evidence needed.",
      },
      {
        id: "G-015-C",
        title: "Conditioning · Missing",
        reason:
          "The conditioning procedure is not documented in the available source.",
        action: "Request the missing source detail.",
      },
      {
        id: "G-015-S",
        title: "Sensor map · Unavailable",
        reason: "The source record has no sensor map to inspect.",
        action: "Request the sensor configuration.",
      },
    ],
    rows: [
      ["Configuration", "CB08-R01", "CB08-R02", "Changed"],
      ["Duration", "60 hours", "72 hours", "Mismatch"],
      ["Conditioning", "Not documented", "CP-06 v1", "Unknown"],
      ["Sensor map", "Not available", "Required for review", "Unknown"],
    ],
  },
};

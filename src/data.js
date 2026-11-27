export const modules = [
  {
    slug: "thermal-test-library",
    name: "Thermal Test Library",
    short: "Your archive, with its context intact.",
    tag: "The source",
    color: "peach",
    icon: "library",
    headline: "Keep the test conditions attached to the report.",
    description:
      "Organize packout versions, payload specifications, thermal profiles and historical reports in one source-linked library.",
    artifact: "An organized history of what was actually tested.",
    steps: [
      [
        "A history organized by packout",
        "Find a report by family, configuration, payload and profile. Keep the run date separate from the report date.",
      ],
      [
        "Every field has an origin",
        "Inspect an extracted condition beside the source passage. Missing conditioning or sensor details stay unknown.",
      ],
      [
        "Versions remain distinct",
        "A proposed component does not overwrite the configuration that was actually tested.",
      ],
      [
        "Suitable evidence is a decision",
        "Your validation owner determines which legacy records are suitable and authorized for review.",
      ],
    ],
    inputs:
      "Approved reports, configuration versions, payload specifications and profile references.",
    output: "A structured source library with provenance and visible unknowns.",
  },
  {
    slug: "test-coverage-review",
    name: "Test Coverage Review",
    short: "See the match. Inspect the difference.",
    tag: "The comparison",
    color: "mint",
    icon: "review",
    headline: "Compare the change with the conditions actually tested.",
    description:
      "Find prior chamber runs that may inform a proposed packout change. Inspect matching conditions, differences and missing evidence before deciding the next step.",
    artifact: "An engineer-reviewed evidence assessment.",
    steps: [
      [
        "Define the change",
        "Compare the previous and proposed configuration. Make the changed insert, requirements and intended exposure explicit.",
      ],
      [
        "Inspect the suggested evidence",
        "Open the report behind the suggestion. Compare payload, profile, duration, conditioning and component versions.",
      ],
      [
        "Keep the differences visible",
        "A payload match may be useful context. It does not establish the thermal relevance of a changed insert.",
      ],
      [
        "Record the next decision",
        "Use a finding as context, challenge it, leave it open or assign an unresolved condition to a draft test plan.",
      ],
    ],
    inputs: "A proposed change and an approved historical record set.",
    output:
      "A reviewable assessment with sources, differences, unknowns and decisions.",
  },
  {
    slug: "chamber-test-planner",
    name: "Chamber Test Planner",
    short: "Give the open condition a next step.",
    tag: "The plan",
    color: "lavender",
    icon: "planner",
    headline: "Turn an open condition into a reviewable test plan.",
    description:
      "Carry unresolved conditions into a draft chamber test plan, with a responsible owner, source rationale and explicit approval state.",
    artifact: "A draft plan for authorized engineering review.",
    steps: [
      [
        "Begin with the gap",
        "Retain the configuration comparison and source that raised the unresolved condition.",
      ],
      [
        "Specify the intended test",
        "Review the profile, duration, conditioning, payload, sensors and criteria under the approved procedure.",
      ],
      [
        "Make responsibility explicit",
        "Assign a test owner and reviewer. A draft assignment does not book a chamber or approve the plan.",
      ],
      [
        "Keep the evidence connected",
        "New physical results return to the assessment before any qualification decision.",
      ],
    ],
    inputs:
      "Reviewed gaps, configuration details and approved test procedures.",
    output: "A draft test plan with owners, rationale and approval status.",
  },
  {
    slug: "qualification-record",
    name: "Qualification Record",
    short: "Keep the reasoning with the record.",
    tag: "The record",
    color: "sky",
    icon: "record",
    headline: "Keep the evidence and review decision in the same record.",
    description:
      "Bring configuration versions, test evidence and reviewer decisions into a structured record for your qualification process.",
    artifact: "An evidence record with an honest approval state.",
    steps: [
      [
        "Follow the evidence chain",
        "Connect requirements and configurations to the runs, findings and decisions.",
      ],
      [
        "Open items survive the export",
        "Unresolved conditions and challenged suggestions stay visible in every snapshot.",
      ],
      [
        "Sign-off has a scope",
        "Retain who reviewed what and under which procedure. A simulated local decision is not an authorized signature.",
      ],
      [
        "Handoff to your existing process",
        "Agree output formats and document-control needs during discovery. Production integrations are separately scoped.",
      ],
    ],
    inputs:
      "Configurations, physical test results, assessments and authorized decisions.",
    output:
      "A qualification evidence record with open items and sign-off status.",
  },
];
export const solutions = [
  {
    slug: "packaging-suppliers",
    name: "Packaging suppliers",
    headline: "Review a packout revision with its test history in view.",
    description:
      "When a component changes, keep the proposed configuration and prior runs together as you discuss the next test with your team or customer.",
    challenge:
      "An insert changes. Which parts of the prior study still inform your decision?",
    visual: "insert",
    steps: [
      "Compare old and proposed configurations",
      "Inspect the documented conditions",
      "Agree the next lab handoff",
    ],
    need: "Approved reports, configuration versions and the engineer who decides relevance.",
  },
  {
    slug: "pharma-distributors",
    name: "Pharmaceutical distributors",
    headline:
      "Compare shipment requirements with the evidence behind the packaging.",
    description:
      "Review payload, duration and exposure requirements against documented packaging conditions. Make differences visible before requesting further evidence or testing.",
    challenge:
      "A warm-weather requirement changes. Is it represented in the available packaging evidence?",
    visual: "profile",
    steps: [
      "Define the intended shipment requirements",
      "Inspect the packaging evidence",
      "Keep missing conditions open",
    ],
    need: "Permission to use the packaging reports and an accountable validation reviewer.",
  },
  {
    slug: "packaging-test-labs",
    name: "Packaging test labs",
    headline: "Give the next chamber test a clear evidence rationale.",
    description:
      "Help a client inspect the configuration, comparable runs and unresolved conditions before agreeing the next test scope.",
    challenge:
      "A customer needs another test. What evidence question should the test answer?",
    visual: "planner",
    steps: [
      "Review the client change request",
      "Agree the evidence gaps",
      "Prepare a reviewable test scope",
    ],
    need: "Client authorization, relevant reports, an agreed procedure and a named test owner.",
  },
];
export const faqs = [
  [
    "Does ThermaStencil qualify packaging?",
    "No. The proposed workflow supports evidence review and test planning. Authorized staff approve qualification through the applicable procedures and physical evidence.",
  ],
  [
    "What is in the public demo?",
    "Two invented cases, fictional organizations, fixed source reports and local reviewer choices. No customer records are connected.",
  ],
  [
    "What if a historical report is incomplete?",
    "Missing values remain unknown. The reviewer can request more evidence or leave the assessment open. The system must not infer suitability from absent information.",
  ],
  [
    "What records are needed for a pilot?",
    "Approved past reports, configuration versions and relevant procedures for one packout family, plus a budget owner, data owner and named validation reviewer.",
  ],
  [
    "Does it replace our test lab or existing software?",
    "The proposed scope is comparison of evidence for a change. The evaluation should establish where this fits alongside your current software, lab services and engineering review.",
  ],
  [
    "Which integrations are available?",
    "Archive formats, system connections, deployment requirements and export needs are discovery items. Production integrations are not available in this preview.",
  ],
  [
    "How is the evaluation priced?",
    "The paid replay is quoted separately. The annual license hypothesis is $60,000 per supplier or distributor validation program, with scope and terms to agree.",
  ],
  [
    "How will we judge the result?",
    "Agree a baseline and held-back replay. Compare time to an engineer-reviewed assessment, missed out-of-range conditions and reviewer agreement under predefined scoring rules.",
  ],
];
export const marketSources = [
  [
    "ISTA",
    "Thermal standards / Standard 20",
    "Design and qualification context for insulated shipping containers.",
    "https://ista.org/thermal_standards.php",
  ],
  [
    "ISTA",
    "7E overview",
    "Thermal profile testing and the distinction from qualification and certification.",
    "https://ista.org/docs/7Eoverview.pdf",
  ],
  [
    "ISTA",
    "PackSight",
    "Existing test planning, reporting and historical comparison software.",
    "https://ista.org/packsight.php",
  ],
  [
    "Cold Chain Technologies",
    "Thermal packaging qualification",
    "Laboratory and field qualification services and physical test context.",
    "https://www.coldchaintech.com/services/thermal-packaging-qualification/",
  ],
  [
    "Cold Chain Technologies",
    "Package thermal analysis",
    "Existing thermal modeling and analysis services.",
    "https://www.coldchaintech.com/services/package-thermal-analysis",
  ],
  [
    "Validaide",
    "Packaging Simulation",
    "Adjacent packaging comparison against lane and seasonal conditions.",
    "https://validaide.com/news/packaging-simulation-launch",
  ],
];

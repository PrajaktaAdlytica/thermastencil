import React, { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  FileText,
  GridFour,
  Warning,
  CheckCircle,
  DownloadSimple,
  ArrowCounterClockwise,
  MagnifyingGlass,
  CaretRight,
  X,
  UserCircle,
  Clock,
  Cube,
  Stack,
  ChartLine,
} from "@phosphor-icons/react";
import { Button, Eyebrow, DemoLabel, SectionHeading, PilotCTA } from "./App";
import { DataChart } from "./Charts";
import { downloadRecord, track } from "./analytics";
import { caseInfo } from "./cases";
import { buildRecord, decisionRationale } from "./export-record";

export function Demo() {
  const [query, setQuery] = useState(""),
    [filter, setFilter] = useState("All cases");
  const cases = Object.values(caseInfo).filter(
    (c) =>
      (filter === "All cases" || c.status === filter) &&
      (c.title + " " + c.id + " " + c.family)
        .toLowerCase()
        .includes(query.toLowerCase()),
  );
  return (
    <>
      <section className="page-hero demo-landing">
        <div>
          <Eyebrow>TEST COVERAGE REVIEW · FICTIONAL WALKTHROUGH</Eyebrow>
          <h1>
            A change. An evidence trail.
            <br />A decision that stays
            <br />
            with the engineer.
          </h1>
          <p>
            Explore two invented reviews. Inspect the source behind a
            suggestion, keep unknowns open and record a local next action.
          </p>
          <DemoLabel />
        </div>
        <div className="demo-landing-image">
          <img
            src="/assets/source-folio.webp"
            alt="Fictional source report folio"
          />
        </div>
      </section>
      <section className="section-pad demo-queue">
        <div className="queue-top">
          <div>
            <span className="label">STRATAVALE PACKAGING · FICTIONAL</span>
            <h2>Your review queue.</h2>
          </div>
          <Link to="/demo/buyer-account" className="text-link">
            View simulated buyer account <ArrowUpRight size={17} />
          </Link>
        </div>
        <div className="queue-toolbar">
          <label className="search-input">
            <MagnifyingGlass size={20} />
            <input
              type="search"
              placeholder="Search these fictional cases"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="Search fictional cases"
            />
          </label>
          <label className="filter-select">
            <span>Show</span>
            <select value={filter} onChange={(e) => setFilter(e.target.value)}>
              <option>All cases</option>
              <option>Review required</option>
              <option>Evidence incomplete</option>
            </select>
          </label>
        </div>
        <div className="queue-cards">
          {cases.map((c) => (
            <Link
              to={`/demo/cases/${c.id}`}
              key={c.id}
              className="case-queue-card"
              onClick={() =>
                track("demo_start", {
                  entry: "queue",
                  scenario: c.id === "CR-014" ? "insert-change" : "incomplete",
                })
              }
            >
              <div className="queue-card-icon">
                <Cube size={30} weight="light" />
              </div>
              <div className="queue-card-content">
                <div className="case-meta">
                  <span>
                    {c.id} · {c.family}
                  </span>
                  <span className="status-tag">{c.status}</span>
                </div>
                <h3>{c.title}</h3>
                <p>{c.description}</p>
                <div className="queue-card-bottom">
                  <span>
                    <UserCircle size={16} />
                    {c.reviewer} · fictional
                  </span>
                  <span>Source {c.sourceDate}</span>
                  <span>
                    Inspect case <ArrowUpRight size={17} />
                  </span>
                </div>
              </div>
            </Link>
          ))}
          {cases.length === 0 && (
            <div className="empty-state">
              <MagnifyingGlass size={35} />
              <h3>No case matches these filters.</h3>
              <p>Only the two fictional preview cases are searched.</p>
              <Button
                secondary
                onClick={() => {
                  setFilter("All cases");
                  setQuery("");
                }}
              >
                Reset filters
              </Button>
            </div>
          )}
        </div>
        <p className="boundary-note">
          <Warning size={17} /> All organizations, sources and reviewer activity
          are invented. Local review choices stay in this browser. No original
          source record is changed.
        </p>
      </section>
      <PilotCTA />
    </>
  );
}
export function DemoCase() {
  const { caseId } = useParams();
  const info = caseInfo[caseId];
  if (!info)
    return (
      <section className="page-hero">
        <h1>Case not found.</h1>
        <Button to="/demo">Back to queue</Button>
      </section>
    );
  return <CaseWorkbench key={caseId} info={info} />;
}
function readState(id) {
  try {
    const s = JSON.parse(localStorage.getItem(`ts-case-${id}`) || "null");
    if (s && s.version === 1 && Array.isArray(s.history)) return s;
  } catch {}
  return {
    version: 1,
    decision: "",
    rationale: "",
    assigned: false,
    owner: "",
    history: [],
  };
}
function CaseWorkbench({ info: c }) {
  const [state, setState] = useState(() => readState(c.id)),
    [rationale, setRationale] = useState(""),
    [error, setError] = useState(""),
    [sourceOpen, setSourceOpen] = useState(false),
    [inspected, setInspected] = useState(false),
    [tab, setTab] = useState("Evidence"),
    [assigning, setAssigning] = useState(false),
    [owner, setOwner] = useState(""),
    [notice, setNotice] = useState(""),
    [storageOK, setStorageOK] = useState(true),
    [exporting, setExporting] = useState(false);
  const dialog = useRef();
  const resetDialog = useRef();
  const incomplete = c.id === "CR-015";
  useEffect(() => {
    try {
      localStorage.setItem(`ts-case-${c.id}`, JSON.stringify(state));
    } catch {
      setStorageOK(false);
    }
  }, [state, c.id]);
  useEffect(() => {
    if (sourceOpen && !dialog.current.open) dialog.current.showModal();
    else if (!sourceOpen && dialog.current.open) dialog.current.close();
  }, [sourceOpen]);
  function update(action, patch = {}) {
    if (
      ["use_as_context", "challenge", "assign"].includes(action) &&
      !rationale.trim()
    ) {
      setError(
        "Add a short rationale so the next reviewer can follow your reasoning.",
      );
      return;
    }
    if (action === "assign" && !owner) {
      setError("Choose a fictional test owner.");
      return;
    }
    setError("");
    const event = {
      event: action,
      actor: `${c.reviewer} (fictional)`,
      timestamp: new Date().toISOString(),
      rationale: rationale.trim(),
      simulation: true,
    };
    setState((s) => ({
      ...s,
      ...patch,
      rationale:
        action === "assign" ? s.rationale : rationale.trim() || s.rationale,
      history: [...s.history, event],
    }));
    setRationale("");
    setAssigning(false);
    setNotice(
      action === "assign"
        ? "Open condition assigned to draft plan TP-014. No test is booked or executed."
        : action === "request_evidence"
          ? "Missing-evidence request recorded locally. No message was sent."
          : "Local decision recorded. All unresolved conditions remain open.",
    );
    track("reviewer_interaction", {
      action,
      scenario: incomplete ? "incomplete" : "insert-change",
    });
  }
  async function exportCurrent() {
    setExporting(true);
    try {
      const response = await fetch("/downloads/example-record.json");
      if (!response.ok) throw new Error("Example record unavailable");
      const base = await response.json();
      const out = buildRecord(c, state, base);
      downloadRecord(out, `ThermaStencil-${c.id}-DEMO.json`);
      setNotice(
        "Current fictional record exported. Open conditions and pending approval are retained.",
      );
    } catch {
      setError("The example could not be exported. Please try again.");
    } finally {
      setExporting(false);
    }
  }
  function reset() {
    setState({
      version: 1,
      decision: "",
      rationale: "",
      assigned: false,
      owner: "",
      history: [],
    });
    setRationale("");
    setOwner("");
    setInspected(false);
    setNotice(
      "Local choices reset. The fictional source records are unchanged.",
    );
    resetDialog.current.close();
  }
  return (
    <section className="workbench">
      <div className="workbench-bar">
        <Link to="/demo">
          <ArrowLeft size={17} /> Review queue
        </Link>
        <DemoLabel />
        <Link to="/demo/buyer-account">
          Simulated buyer account <ArrowUpRight size={15} />
        </Link>
      </div>
      <div className="workbench-header">
        <div>
          <div className="breadcrumbs">
            {c.id} <CaretRight size={12} />
            {c.family} <CaretRight size={12} />
            {c.date}
          </div>
          <h1>{c.title}</h1>
          <p>
            {c.previous} <ArrowRight size={16} /> {c.proposed} <span>·</span>{" "}
            {c.reviewer}, fictional reviewer
          </p>
        </div>
        <div className="workbench-header-actions">
          <button
            className="button button-secondary"
            onClick={() => resetDialog.current.showModal()}
          >
            <ArrowCounterClockwise size={17} /> Reset demo
          </button>
          <Button onClick={exportCurrent} disabled={exporting}>
            <DownloadSimple size={17} />
            {exporting ? "Preparing…" : "Export example record"}
          </Button>
        </div>
      </div>
      <div className="workbench-status">
        <span className="status-tag">
          {incomplete ? "Evidence incomplete" : "Review required"}
        </span>
        <span>{c.gaps.length} open conditions</span>
        <span>
          <Clock size={15} />{" "}
          {state.assigned
            ? "Draft plan TP-014 · Pending approval"
            : "No plan assigned"}
        </span>
        <span>Not a qualification approval</span>
      </div>
      {!storageOK && (
        <div role="status" className="warning-banner">
          Browser storage is unavailable. Choices remain in this session only.
        </div>
      )}
      {notice && (
        <div role="status" className="notice">
          <CheckCircle size={20} />
          {notice}
          <button
            aria-label="Dismiss notification"
            onClick={() => setNotice("")}
          >
            <X size={16} />
          </button>
        </div>
      )}
      <div className="workbench-tabs" role="tablist" aria-label="Case views">
        {["Evidence", "Comparison", "Review history"].map((t) => (
          <button
            role="tab"
            key={t}
            id={`case-tab-${t.replaceAll(" ", "-")}`}
            aria-controls="case-panel"
            aria-selected={tab === t}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>
      <div
        id="case-panel"
        role="tabpanel"
        aria-labelledby={`case-tab-${tab.replaceAll(" ", "-")}`}
      >
        {tab === "Evidence" ? (
          <div className="workbench-columns">
            <div className="evidence-column">
              <article className="work-panel">
                <div className="panel-top">
                  <span className="label">PROPOSED CHANGE</span>
                  <Cube size={20} />
                </div>
                <h3>
                  {c.previous} <ArrowRight size={17} /> {c.proposed}
                </h3>
                {!incomplete && (
                  <img
                    className="work-inserts"
                    src="/assets/insert-pair.webp"
                    alt="Previous cream insert IN-A and proposed rose insert IN-B"
                  />
                )}
                <div className="field-comparison">
                  {c.rows
                    .slice(0, incomplete ? 4 : 4)
                    .map(([field, prior, proposed, status]) => (
                      <div key={field}>
                        <span>{field}</span>
                        <div>
                          <span>{prior}</span>
                          <ArrowRight size={13} />
                          <strong>{proposed}</strong>
                        </div>
                        <em
                          className={
                            status === "Same" ? "field-same" : "field-changed"
                          }
                        >
                          {status}
                        </em>
                      </div>
                    ))}
                </div>
              </article>
              <article className="work-panel">
                <span className="label">OPEN CONDITIONS</span>
                {c.gaps.map((g) => (
                  <div className="gap-item" key={g.id}>
                    <span className="gap-symbol">
                      <Warning size={18} />
                    </span>
                    <div>
                      <span className="meta">{g.id}</span>
                      <h4>{g.title}</h4>
                      <p>{g.reason}</p>
                      <span className="status-tag">
                        {g.id === "G-014-W" && state.assigned
                          ? "Assigned · Still open"
                          : "Open"}
                      </span>
                    </div>
                  </div>
                ))}
              </article>
            </div>
            <div className="evidence-column">
              <article className="work-panel source-panel">
                <div className="panel-top">
                  <span className="label">SOURCE EVIDENCE</span>
                  <FileText size={20} />
                </div>
                <div className="source-heading">
                  <h3>{c.source}</h3>
                  <span className="tiny-badge">v1</span>
                </div>
                <p className="meta">
                  {c.sourceKind} · {c.sourceDate}
                </p>
                <dl className="source-meta">
                  <div>
                    <dt>Locator</dt>
                    <dd>{c.locator}</dd>
                  </div>
                  <div>
                    <dt>Run</dt>
                    <dd>{c.run}</dd>
                  </div>
                  <div>
                    <dt>Run date</dt>
                    <dd>{c.runDate}</dd>
                  </div>
                </dl>
                <div className="source-paper">
                  <span className="label">ORIGINAL FICTIONAL EXCERPT</span>
                  <p>
                    {incomplete ? (
                      <>
                        “Run RUN-061 lasted <mark>60 hours</mark>. The available
                        document does not include the conditioning procedure or
                        sensor map.”
                      </>
                    ) : (
                      <>
                        “Run RUN-042 used configuration SV12-R03 with insert{" "}
                        <mark>IN-A v1</mark> and payload{" "}
                        <mark>PL-04, 4 kg</mark>. Profile: AMB-M01 v1. Duration:
                        72 hours.”
                      </>
                    )}
                  </p>
                  <span className="meta">
                    {c.source} · {c.sourceDate} · {c.locator}
                  </span>
                </div>
                <Button
                  secondary
                  onClick={() => {
                    setSourceOpen(true);
                    setInspected(true);
                    track("source_inspect", {
                      scenario: incomplete ? "incomplete" : "insert-change",
                    });
                  }}
                >
                  Inspect full source excerpt <ArrowUpRight size={16} />
                </Button>
              </article>
              <article className="work-panel suggestion-panel">
                <div className="panel-top">
                  <span className="label">AI-SUPPORTED SUGGESTION</span>
                  <span className="tiny-badge">
                    {incomplete ? "F-015-A" : "F-014-A"}
                  </span>
                </div>
                <h3>
                  {incomplete
                    ? "Evidence is incomplete."
                    : "Useful context. A material difference."}
                </h3>
                <p>{c.suggestion}</p>
                <details className="why-suggested">
                  <summary>
                    Why this suggestion? <CaretRight size={16} />
                  </summary>
                  <ul>
                    {incomplete ? (
                      <>
                        <li>The prior run is shorter than the requirement.</li>
                        <li>Conditioning is missing.</li>
                        <li>Sensor positions cannot be verified.</li>
                      </>
                    ) : (
                      <>
                        <li>Payload identity and mass match.</li>
                        <li>AMB-M01 and 72-hour duration match.</li>
                        <li>Source used IN-A; IN-B is proposed.</li>
                        <li>AMB-W02 has no matching run.</li>
                      </>
                    )}
                  </ul>
                </details>
              </article>
            </div>
            <aside className="review-column">
              <article className="work-panel reviewer-panel mint">
                <UserCircle size={30} weight="light" />
                <span className="label">LOCAL REVIEW DECISION</span>
                <h3>{c.reviewer}</h3>
                <p className="meta">
                  {incomplete
                    ? "Lab analyst"
                    : "Packaging validation engineering lead"}{" "}
                  · Fictional
                </p>
                <div className="current-decision">
                  <span className="label">CURRENT STATE</span>
                  <strong>
                    {state.decision
                      ? state.decision.replaceAll("_", " ")
                      : "Awaiting your review"}
                  </strong>
                  {decisionRationale(state) && (
                    <p>{decisionRationale(state)}</p>
                  )}
                </div>
                <label>
                  Reviewer rationale
                  <textarea
                    rows={4}
                    value={rationale}
                    onChange={(e) => setRationale(e.target.value)}
                    placeholder="Explain the decision using this fictional case. Do not enter confidential information."
                  />
                </label>
                {!inspected && (
                  <p className="meta">
                    Inspect the source before using the finding as context.
                  </p>
                )}
                <div className="review-actions">
                  {!incomplete && (
                    <>
                      <Button
                        disabled={!inspected}
                        onClick={() =>
                          update("use_as_context", {
                            decision: "use_as_context",
                          })
                        }
                      >
                        Use as context
                      </Button>
                      <Button
                        secondary
                        onClick={() =>
                          update("challenge", { decision: "challenge" })
                        }
                      >
                        Challenge suggestion
                      </Button>
                    </>
                  )}
                  <Button
                    secondary
                    onClick={() =>
                      update("leave_open", { decision: "leave_open" })
                    }
                  >
                    Leave open
                  </Button>
                  {incomplete ? (
                    <Button
                      onClick={() =>
                        update("request_evidence", {
                          decision: "request_evidence",
                        })
                      }
                    >
                      Request missing evidence
                    </Button>
                  ) : (
                    <Button
                      secondary
                      onClick={() => {
                        setAssigning(!assigning);
                        setError("");
                      }}
                    >
                      {state.assigned
                        ? "Edit draft-plan assignment"
                        : "Assign open condition"}
                    </Button>
                  )}
                </div>
                {assigning && (
                  <div className="assignment-form">
                    <h4>Assign AMB-W02</h4>
                    <label>
                      Test owner
                      <select
                        value={owner}
                        onChange={(e) => setOwner(e.target.value)}
                      >
                        <option value="">Choose fictional owner</option>
                        <option value="Owen Reed (fictional)">
                          Owen Reed · Program manager
                        </option>
                        <option value="Mira Shah (fictional)">
                          Mira Shah · Validation lead
                        </option>
                      </select>
                    </label>
                    <p className="meta">
                      Add the rationale above. TP-014 remains draft; no test is
                      booked or executed.
                    </p>
                    <Button
                      onClick={() =>
                        update("assign", { assigned: true, owner })
                      }
                    >
                      Confirm local assignment
                    </Button>
                  </div>
                )}
                {error && (
                  <p role="alert" className="form-error">
                    {error}
                  </p>
                )}
                <p className="authority-note">
                  <Warning size={15} /> Demo action only. This does not approve
                  qualification.
                </p>
              </article>
              {state.assigned && (
                <article className="work-panel">
                  <span className="label">DRAFT PLAN · TP-014</span>
                  <h3>AMB-W02</h3>
                  <p>Owner: {state.owner}</p>
                  <div className="status-tag">Pending approval</div>
                  <p className="meta">Chamber not booked · Test not executed</p>
                </article>
              )}
            </aside>
          </div>
        ) : tab === "Comparison" ? (
          <div className="comparison-view">
            <div className="work-panel">
              <div className="panel-top">
                <h3>Condition-by-condition comparison</h3>
                <DemoLabel />
              </div>
              <div className="table-scroll">
                <table className="full-comparison">
                  <thead>
                    <tr>
                      <th>Condition</th>
                      <th>Prior evidence</th>
                      <th>Proposed requirement</th>
                      <th>State</th>
                    </tr>
                  </thead>
                  <tbody>
                    {c.rows.map(([f, a, b, s]) => (
                      <tr key={f}>
                        <th>{f}</th>
                        <td>{a}</td>
                        <td>{b}</td>
                        <td>
                          <span className="status-tag">{s}</span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
            <div className="work-panel">
              <h3>
                {incomplete
                  ? "Duration and missing evidence"
                  : "Evidence field matrix"}
              </h3>
              {incomplete ? (
                <p>
                  The 60-hour source does not substantiate the 72-hour
                  requirement. Conditioning and sensor map remain unknown.
                </p>
              ) : (
                <DataChart kind="matrix" height={280} />
              )}
            </div>
          </div>
        ) : (
          <div className="work-panel history-panel">
            <div className="panel-top">
              <h3>Local review history</h3>
              <DemoLabel />
            </div>
            {state.history.length ? (
              state.history.map((h, i) => (
                <div className="history-event" key={i}>
                  <Clock size={19} />
                  <div>
                    <strong>{h.event.replaceAll("_", " ")}</strong>
                    <span>
                      {h.actor} ·{" "}
                      {new Intl.DateTimeFormat("cs-CZ", {
                        dateStyle: "medium",
                        timeStyle: "short",
                        timeZone: "Europe/Prague",
                      }).format(new Date(h.timestamp))}
                    </span>
                    {h.rationale && <p>{h.rationale}</p>}
                  </div>
                </div>
              ))
            ) : (
              <div className="empty-state">
                <Clock size={32} />
                <h3>No local decisions yet.</h3>
                <p>
                  Inspect the source and record a decision. Original fictional
                  reports remain unchanged.
                </p>
                <Button secondary onClick={() => setTab("Evidence")}>
                  Return to evidence
                </Button>
              </div>
            )}
          </div>
        )}
      </div>
      <div className="workbench-bottom">
        <p>
          <Warning size={17} /> The validation engineer determines what requires
          testing. Physical qualification remains necessary.
        </p>
        <Link
          to="/pilot"
          className="text-link"
          onClick={() => track("pilot_cta", { entry: "workbench" })}
        >
          Discuss this workflow for your packout <ArrowUpRight size={17} />
        </Link>
      </div>
      <dialog
        ref={dialog}
        className="source-dialog"
        onClose={() => setSourceOpen(false)}
        onClick={(e) => {
          if (e.target === e.currentTarget) setSourceOpen(false);
        }}
      >
        <div className="dialog-header">
          <div>
            <span className="label">
              {c.source} · v1 · {c.sourceDate}
            </span>
            <h2>Source inspection</h2>
          </div>
          <button
            aria-label="Close source"
            onClick={() => setSourceOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        <DemoLabel />
        <div className="source-document">
          <span className="label">{c.sourceKind.toUpperCase()}</span>
          <h3>
            {c.run} — {c.family}
          </h3>
          <p>
            Document date: {c.sourceDate}
            <br />
            Run date: {c.runDate}
            <br />
            Reference: {c.locator}
          </p>
          <hr />
          {incomplete ? (
            <>
              <h4>Available report details</h4>
              <p>
                Configuration CB08-R01. Run duration: <mark>60 hours</mark>.
              </p>
              <h4>Unavailable source details</h4>
              <p>
                Conditioning procedure: <b>not documented</b>.<br />
                Sensor map: <b>not available</b>.
              </p>
              <p>
                The proposed 72-hour requirement and CP-06 v1 conditioning
                cannot be assessed from the available source alone.
              </p>
            </>
          ) : (
            <>
              <h4>Configuration and conditions</h4>
              <p>
                Run RUN-042 used configuration SV12-R03 with insert{" "}
                <mark>IN-A v1</mark> and payload <mark>PL-04, 4 kg</mark>. Outer
                carton BX-12 v2. Refrigerant PCM-05, six units. Conditioning
                CP-03 v1.
              </p>
              <h4>Exposure and result</h4>
              <p>
                Profile: <mark>AMB-M01 v1</mark>. Duration:{" "}
                <mark>72 hours</mark>. The fictional source records a pass for
                its own 2–8 °C criteria and original conditions.
              </p>
              <h4>Review boundary</h4>
              <p>
                This report does not test the proposed insert IN-B or profile
                AMB-W02. It does not establish qualification of Rev 04.
              </p>
            </>
          )}
          <hr />
          <p className="meta">
            Invented source written for this concept preview. It does not
            reproduce an institution's licensed profile, real test report or
            physical qualification evidence.
          </p>
        </div>
        <Button onClick={() => setSourceOpen(false)}>Return to review</Button>
      </dialog>
      <dialog className="reset-dialog" ref={resetDialog}>
        <h2>Reset this fictional case?</h2>
        <p>
          This clears local review decisions and assignments for {c.id}. The
          source records remain unchanged.
        </p>
        <div className="actions">
          <Button secondary onClick={() => resetDialog.current.close()}>
            Keep decisions
          </Button>
          <Button onClick={reset}>Reset local choices</Button>
        </div>
      </dialog>
    </section>
  );
}
export function BuyerAccount() {
  return (
    <>
      <section className="page-hero centered-hero">
        <Eyebrow>SEPARATE SIMULATED CRM</Eyebrow>
        <h1>
          A buyer conversation.
          <br />
          With its prerequisites visible.
        </h1>
        <p>
          This invented account shows how an evaluation might be scoped. It does
          not represent a funded pilot or actual sales activity.
        </p>
        <DemoLabel />
      </section>
      <section className="section-pad account-view">
        <article className="work-panel">
          <div className="panel-top">
            <div>
              <span className="label">STRATAVALE PACKAGING · FICTIONAL</span>
              <h2>Evaluation readiness</h2>
            </div>
            <span className="status-tag">Prerequisites open</span>
          </div>
          <div className="account-fields">
            {[
              [
                "Buyer / champion",
                "Mira Shah · Packaging validation engineering lead",
              ],
              ["Program operator", "Owen Reed · Validation program manager"],
              ["Proposed scope", "Test Coverage Review · SV-12 family"],
              ["Data permission", "Not authorized for real data"],
              ["Data owner", "Not yet named"],
              [
                "Baseline",
                "Current engineer-led review; timing and scoring not established",
              ],
              ["Evaluation quote", "Not issued"],
              ["Signed scope", "Not signed"],
              ["Success threshold", "To agree"],
              ["Scope signer & renewal owner", "To confirm"],
              [
                "Next action",
                "Discuss scope with budget owner and request data-owner authorization",
              ],
            ].map(([k, v]) => (
              <div key={k}>
                <span>{k}</span>
                <strong>{v}</strong>
              </div>
            ))}
          </div>
        </article>
        <article className="work-panel">
          <span className="label">SIMULATED ACTIVITY</span>
          <h3>Readiness, not invented commitment.</h3>
          {[
            ["18. 11. 2026", "Fictional discovery note added"],
            ["20. 11. 2026", "Example source inventory drafted"],
            ["27. 11. 2026", "Evaluation prerequisites remain open"],
          ].map(([d, t]) => (
            <div className="history-event" key={d}>
              <Clock size={19} />
              <div>
                <strong>{t}</strong>
                <span>{d} · Simulated</span>
              </div>
            </div>
          ))}
          <Button to="/demo/cases/CR-014" secondary>
            Inspect the engineering case <ArrowRight size={17} />
          </Button>
        </article>
      </section>
    </>
  );
}

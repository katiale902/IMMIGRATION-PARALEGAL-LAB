import Link from "next/link";
import { caseLibrary } from "@/lib/data";

export default function CaseWorkspacePage({
  params,
}: {
  params: { caseId: string };
}) {
  const caseItem = caseLibrary.find((item) => item.id === params.caseId) ?? caseLibrary[0];

  return (
    <main className="page-layout">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Workspace</p>
            <h1>Case view</h1>
          </div>
        </div>

        <nav className="nav stack-nav">
          <Link className="nav-item active" href={`/cases/${caseItem.id}/workspace`}>Overview</Link>
          <Link className="nav-item" href={`/cases/${caseItem.id}/workspace`}>Client</Link>
          <Link className="nav-item" href={`/cases/${caseItem.id}/workspace`}>Facts</Link>
          <Link className="nav-item" href={`/cases/${caseItem.id}/workspace`}>Timeline</Link>
          <Link className="nav-item" href={`/cases/${caseItem.id}/workspace`}>Research</Link>
          <Link className="nav-item" href={`/cases/${caseItem.id}/workspace`}>Escalation</Link>
        </nav>
      </aside>

      <section className="page-main workspace-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Workspace</p>
            <h2>{caseItem.title}</h2>
          </div>
          <div className="header-actions">
            <Link className="secondary-button inline-button" href={`/cases/${caseItem.id}`}>
              Back to case
            </Link>
            <button className="primary-button">Submit work</button>
          </div>
        </header>

        <div className="workspace-grid">
          <div className="panel">
            <div className="panel-header">
              <h3>Current task</h3>
            </div>
            <h4 className="section-title">Assignment</h4>
            <p className="body-copy">
              Review the facts, confirm the timeline, identify missing evidence, and summarize the strongest issues for attorney review.
            </p>

            <div className="note-box">
              <strong>Priority:</strong> Confirm whether dates or facts conflict before drafting the final memo.
            </div>

            <textarea className="text-area" defaultValue="Draft your assignment here..." />
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Case facts</h3>
            </div>
            <ul className="fact-list">
              {caseItem.facts.map((fact) => (
                <li key={fact}>{fact}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Supporting docs</h3>
            </div>
            <ul className="doc-list">
              <li>Passport scan</li>
              <li>Marriage certificate</li>
              <li>Employment records</li>
              <li>Bank statements</li>
              <li>Travel history</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

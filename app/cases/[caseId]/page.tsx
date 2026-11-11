import Link from "next/link";
import { caseLibrary } from "@/lib/data";

export default function CaseDetailPage({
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
            <p className="eyebrow">Training platform</p>
            <h1>Immigration Paralegal Lab</h1>
          </div>
        </div>

        <nav className="nav">
          <Link className="nav-item" href="/">Dashboard</Link>
          <Link className="nav-item active" href="/cases">Cases</Link>
          <Link className="nav-item" href="/research">Research</Link>
          <Link className="nav-item" href="/progress">Progress</Link>
          <Link className="nav-item" href="/settings">Settings</Link>
        </nav>
        <div className="mini-card">
          <p className="eyebrow">Selected case</p>
          <h3>{caseItem.title}</h3>
          <p>{caseItem.practiceArea}</p>
        </div>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Case details</p>
            <h2>{caseItem.title}</h2>
          </div>
          <div className="header-actions">
            <button className="secondary-button inline-button">Reset</button>
            <Link className="primary-button" href={`/cases/${caseItem.id}/workspace`}>
              Start case
            </Link>
          </div>
        </header>

        <div className="content-grid two-column">
          <div className="panel">
            <div className="panel-header">
              <h3>Overview</h3>
              <span className="chip">{caseItem.difficulty}</span>
            </div>
            <p className="body-copy">{caseItem.summary}</p>

            <h4 className="section-title">Learning objectives</h4>
            <ul className="bullet-list">
              {caseItem.objectives.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Case tasks</h3>
            </div>
            <ul className="task-list">
              {caseItem.tasks.map((task) => (
                <li key={task}>{task}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Client facts</h3>
          </div>
          <ul className="fact-list">
            {caseItem.facts.map((fact) => (
              <li key={fact}>{fact}</li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

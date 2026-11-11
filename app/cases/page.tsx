import Link from "next/link";
import { caseLibrary } from "@/lib/data";

export default function CasesPage() {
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
          <p className="eyebrow">Current workflow</p>
          <h3>Case review</h3>
          <p>Browse fictional files, review facts, and organize missing evidence.</p>
        </div>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Case library</p>
            <h2>Training cases</h2>
          </div>
          <Link className="primary-button" href="/cases/case-001">
            Open first case
          </Link>
        </header>

        <div className="panel">
          <div className="panel-header two-up">
            <h3>Available simulations</h3>
            <span className="status-pill">4 active</span>
          </div>

          <div className="case-grid">
            {caseLibrary.map((item) => (
              <article className="case-card wide-card" key={item.id}>
                <div className="case-topline">
                  <span>{item.title}</span>
                  <span className="chip">{item.difficulty}</span>
                </div>
                <h4>{item.practiceArea}</h4>
                <p>{item.summary}</p>

                <ul className="compact-list">
                  {item.objectives.map((objective) => (
                    <li key={objective}>{objective}</li>
                  ))}
                </ul>

                <div className="card-actions">
                  <span className="muted-text">{item.status}</span>
                  <Link className="secondary-button" href={`/cases/${item.id}`}>
                    View case
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

import Link from "next/link";
import { trainingModules, activityFeed } from "@/lib/data";

export default function ResearchPage() {
  return (
    <main className="page-layout">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Research</p>
            <h1>Workflows</h1>
          </div>
        </div>

        <nav className="nav">
          <Link className="nav-item" href="/">Dashboard</Link>
          <Link className="nav-item" href="/cases">Cases</Link>
          <Link className="nav-item active" href="/research">Research</Link>
          <Link className="nav-item" href="/progress">Progress</Link>
          <Link className="nav-item" href="/settings">Settings</Link>
        </nav>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Research workspace</p>
            <h2>Practice and review</h2>
          </div>
          <button className="primary-button">Save research log</button>
        </header>

        <div className="content-grid two-column">
          <div className="panel">
            <div className="panel-header">
              <h3>Research modules</h3>
            </div>
            <ul className="module-list">
              {trainingModules.map((module) => (
                <li key={module}>{module}</li>
              ))}
            </ul>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Activity feed</h3>
            </div>
            <ul className="activity-list">
              {activityFeed.map((entry) => (
                <li key={entry}>{entry}</li>
              ))}
            </ul>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header">
            <h3>Research notes</h3>
          </div>
          <textarea className="text-area tall" defaultValue="Research question: Does the applicant qualify under the relevant family-based category?\n\nKey authorities: statute, USCIS guidance, and supporting documentation." />
        </div>
      </section>
    </main>
  );
}

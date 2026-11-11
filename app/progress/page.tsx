import Link from "next/link";
import { skillSummary } from "@/lib/data";

export default function ProgressPage() {
  return (
    <main className="page-layout">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Learning</p>
            <h1>Progress</h1>
          </div>
        </div>

        <nav className="nav">
          <Link className="nav-item" href="/">Dashboard</Link>
          <Link className="nav-item" href="/cases">Cases</Link>
          <Link className="nav-item" href="/research">Research</Link>
          <Link className="nav-item active" href="/progress">Progress</Link>
          <Link className="nav-item" href="/settings">Settings</Link>
        </nav>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Skills tracker</p>
            <h2>Competency overview</h2>
          </div>
          <button className="primary-button">Update goals</button>
        </header>

        <div className="panel">
          <div className="panel-header">
            <h3>Skill performance</h3>
          </div>

          <div className="skill-stack">
            {skillSummary.map((skill) => (
              <div key={skill.skill} className="skill-row">
                <div className="skill-header">
                  <span>{skill.skill}</span>
                  <strong>
                    {skill.level}/{skill.total}
                  </strong>
                </div>
                <div className="progress-bar">
                  <span style={{ width: `${(skill.level / skill.total) * 100}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

const stats = [
  { label: "Cases", value: "12" },
  { label: "Skills", value: "14" },
  { label: "Progress", value: "68%" },
  { label: "Recent review", value: "2h ago" },
];

const quickActions = [
  "Start case",
  "Research practice",
  "View curriculum",
  "Review skills",
];

const caseCards = [
  {
    title: "Case 001",
    area: "Family-based adjustment",
    difficulty: "Beginner",
    status: "Ready to start",
  },
  {
    title: "Case 004",
    area: "RFE review",
    difficulty: "Intermediate",
    status: "In progress",
  },
  {
    title: "Case 007",
    area: "Naturalization",
    difficulty: "Advanced",
    status: "Needs review",
  },
];

export default function HomePage() {
  return (
    <main className="page-shell">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Training platform</p>
            <h1>Immigration Paralegal Lab</h1>
          </div>
        </div>

        <nav className="nav">
          <a className="nav-item active" href="#">Dashboard</a>
          <a className="nav-item" href="#">Cases</a>
          <a className="nav-item" href="#">Curriculum</a>
          <a className="nav-item" href="#">Research</a>
          <a className="nav-item" href="#">Progress</a>
          <a className="nav-item" href="#">Settings</a>
        </nav>

        <div className="mini-card">
          <p className="eyebrow">Current focus</p>
          <h3>Timeline construction</h3>
          <p>Build a clean chronology with evidence-backed dates and notes.</p>
        </div>
      </aside>

      <section className="main-panel">
        <header className="topbar">
          <div>
            <p className="eyebrow">Welcome back</p>
            <h2>Training dashboard</h2>
          </div>
          <button className="primary-button">Open case</button>
        </header>

        <div className="stats-grid">
          {stats.map((item) => (
            <div key={item.label} className="stat-card">
              <span>{item.label}</span>
              <strong>{item.value}</strong>
            </div>
          ))}
        </div>

        <div className="content-grid">
          <div className="panel large-panel">
            <div className="panel-header">
              <h3>Quick actions</h3>
            </div>
            <div className="action-grid">
              {quickActions.map((action) => (
                <button key={action} className="action-button">
                  {action}
                </button>
              ))}
            </div>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Skills</h3>
            </div>
            <ul className="skill-list">
              <li><span>Issue spotting</span><em>3/4</em></li>
              <li><span>Document review</span><em>4/4</em></li>
              <li><span>Legal research</span><em>2/4</em></li>
              <li><span>Attorney escalation</span><em>3/4</em></li>
            </ul>
          </div>
        </div>

        <div className="panel">
          <div className="panel-header two-up">
            <h3>Case library</h3>
            <button className="link-button">View all</button>
          </div>

          <div className="case-grid">
            {caseCards.map((entry) => (
              <article key={entry.title} className="case-card">
                <div className="case-topline">
                  <span>{entry.title}</span>
                  <span className="chip">{entry.difficulty}</span>
                </div>
                <h4>{entry.area}</h4>
                <p>{entry.status}</p>
                <button className="secondary-button">Continue</button>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}

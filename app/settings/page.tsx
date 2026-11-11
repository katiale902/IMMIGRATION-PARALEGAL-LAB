import Link from "next/link";

export default function SettingsPage() {
  return (
    <main className="page-layout">
      <aside className="sidebar">
        <div className="brand-block">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Settings</p>
            <h1>Preferences</h1>
          </div>
        </div>

        <nav className="nav">
          <Link className="nav-item" href="/">Dashboard</Link>
          <Link className="nav-item" href="/cases">Cases</Link>
          <Link className="nav-item" href="/research">Research</Link>
          <Link className="nav-item" href="/progress">Progress</Link>
          <Link className="nav-item active" href="/settings">Settings</Link>
        </nav>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Application</p>
            <h2>Workspace settings</h2>
          </div>
          <button className="primary-button">Save changes</button>
        </header>

        <div className="content-grid two-column">
          <div className="panel">
            <div className="panel-header">
              <h3>Display</h3>
            </div>
            <ul className="settings-list">
              <li>Responsive layout: enabled</li>
              <li>iPad mode: optimized</li>
              <li>Wide desktop layout: enabled</li>
              <li>Touch targets: large</li>
            </ul>
          </div>

          <div className="panel">
            <div className="panel-header">
              <h3>Training preferences</h3>
            </div>
            <ul className="settings-list">
              <li>Case difficulty: adaptive</li>
              <li>AI hints: progressive</li>
              <li>Privacy mode: private</li>
              <li>Alerts: weekly summary</li>
            </ul>
          </div>
        </div>
      </section>
    </main>
  );
}

"use client";

import Link from "next/link";
import { useState } from "react";

const requirements = [
  "Completed the assigned case simulations and written work",
  "Completed the curriculum modules selected for this training plan",
  "Completed a capstone case review and quality-control checklist",
  "Reviewed feedback and identified next steps for continued learning",
];

export default function CompletionPage() {
  const [checked, setChecked] = useState<boolean[]>(requirements.map(() => false));
  const [name, setName] = useState("");
  const isComplete = checked.every(Boolean) && name.trim().length > 0;

  function toggleRequirement(index: number) {
    setChecked((current) => current.map((value, item) => item === index ? !value : value));
  }

  return (
    <main className="page-layout">
      <aside className="sidebar">
        <Link className="brand-block brand-link" href="/">
          <div className="brand-mark">IP</div>
          <div>
            <p className="eyebrow">Training platform</p>
            <h1>Immigration Paralegal Lab</h1>
          </div>
        </Link>
        <nav className="nav" aria-label="Main navigation">
          <Link className="nav-item" href="/">Dashboard</Link>
          <Link className="nav-item" href="/cases">Cases</Link>
          <Link className="nav-item" href="/research">Research</Link>
          <Link className="nav-item" href="/progress">Progress</Link>
          <Link className="nav-item active" href="/completion" aria-current="page">Finish line</Link>
          <Link className="nav-item" href="/settings">Settings</Link>
        </nav>
        <div className="mini-card">
          <p className="eyebrow">A meaningful milestone</p>
          <h3>Practice, reflect, improve</h3>
          <p>Training completion marks learning progress. It is not a professional credential.</p>
        </div>
      </aside>

      <section className="page-main">
        <header className="topbar">
          <div>
            <p className="eyebrow">Program finish line</p>
            <h2>Training completion</h2>
            <p className="body-copy">Review the milestones, then create a printable record of completed training.</p>
          </div>
        </header>

        <div className="completion-layout">
          <section className="panel completion-panel" aria-labelledby="requirements-heading">
            <div className="panel-header">
              <h3 id="requirements-heading">Completion checklist</h3>
              <span className={isComplete ? "status-pill status-done" : "status-pill"}>
                {isComplete ? "Checklist complete" : `${checked.filter(Boolean).length} of ${requirements.length} complete`}
              </span>
            </div>
            <p className="muted-text">Confirm these milestones only after completing them. This checklist is currently self-reported and is not connected to verified case evaluations.</p>
            <div className="completion-checklist">
              {requirements.map((requirement, index) => (
                <label className="check-row" key={requirement}>
                  <input
                    type="checkbox"
                    checked={checked[index]}
                    onChange={() => toggleRequirement(index)}
                  />
                  <span>{requirement}</span>
                </label>
              ))}
            </div>
            <label className="field-label" htmlFor="trainee-name">Name for the training record</label>
            <input
              className="text-input"
              id="trainee-name"
              autoComplete="name"
              value={name}
              onChange={(event) => setName(event.target.value)}
              placeholder="Enter your name"
            />
            <p className="muted-text small-copy">The name stays in this page and is used only for the printable record. Do not enter sensitive personal information.</p>
          </section>

          <section className="certificate" aria-labelledby="certificate-title">
            <div className="certificate-inner">
              <div className="certificate-seal" aria-hidden="true">IP</div>
              <p className="eyebrow">Immigration Paralegal Lab</p>
              <h3 id="certificate-title">Training Completion Record</h3>
              <p className="certificate-intro">This record acknowledges that</p>
              <p className="certificate-name">{name.trim() || "Trainee name"}</p>
              <p className="certificate-intro">has reported completing the selected educational simulations and training milestones.</p>
              <div className="certificate-rule" />
              <p className="certificate-disclaimer"><strong>Educational record only.</strong> This is not a professional certification, license, qualification, or independent assessment of readiness to perform paralegal work. It does not authorize legal practice or replace attorney supervision. All case exercises are simulations.</p>
              {isComplete ? (
                <button className="primary-button print-button" type="button" onClick={() => window.print()}>
                  Print / Save as PDF
                </button>
              ) : (
                <p className="certificate-hint">Complete the checklist and enter a name to enable printing.</p>
              )}
            </div>
          </section>
        </div>

        <div className="finish-note">
          <strong>What this finish line means:</strong> you have a structured record of training milestones to discuss with a supervising attorney or prospective employer. Demonstrated readiness should be assessed through actual work, references, and appropriate supervision—not this record alone.
        </div>
      </section>
    </main>
  );
}

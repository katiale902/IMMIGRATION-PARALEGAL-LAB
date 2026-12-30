"use client";
import Link from "next/link";
import LabNav from "@/components/LabNav";
import {caseLibrary} from "@/lib/data";
import {completeCount,focusOptions,nextTask,setFocus,tasks} from "@/lib/training";
import {useTraining} from "@/lib/use-training";

export default function HomePage(){
  const {state,ready,error,update}=useTraining();
  const count=completeCount(state);
  const next=nextTask(state);
  const available=caseLibrary.filter(c=>c.available).length;
  const focusMinutes=focusOptions.find(f=>f.id===state.focus)!.minutes;
  return <main className="page-layout lab-layout">
    <LabNav active="/"/>
    <section className="page-main mission-home">
      <header className="topbar"><div><h2>Your case desk</h2><p className="body-copy">Every small step builds a professional habit.</p></div><span className="local-label">Local training</span></header>
      {error&&<p role="alert" className="save-error">{error}</p>}
      {!ready?<p role="status">{error?"Training record unavailable.":"Loading your training record…"}</p>:<>
      <section aria-labelledby="mission-heading" className="mission-hero">
        <div>
          <p className="mission-kicker">CASE 001 · Family immigration</p>
          <h3 id="mission-heading">The Missing Entry Record</h3>
          <p>{state.reviewed?"Your self-review is complete. Revisit the evidence whenever you want.":next?next.title:"Your four work products are ready for self-review."}</p>
          {next&&<p className="focus-session">{focusMinutes} min focus session · {next.minutes>focusMinutes?"Start with one small part; save it for next time.":"Work at your own pace; stop when ready."}</p>}
          <Link className="mission-primary" href={next?"/cases/case-001/workspace?task="+next.id:"/cases/case-001/workspace?task=review"}>{state.reviewed?"Revisit mission":next?(count||tasks.some(t=>state.records[t.id].draft)?"Continue mission":"Start mission"):"Review my work"} <span aria-hidden="true">→</span></Link>
        </div>
        <div className="mission-progress"><strong>{count}<span> / {tasks.length}</span></strong><label>Work products complete</label><progress max={tasks.length} value={count} aria-label="Completed practice work products"/></div>
      </section>
      <section className="focus-panel panel" aria-labelledby="focus-heading">
        <h3 id="focus-heading">How much focus do you have?</h3>
        <div className="focus-choices">{focusOptions.map(f=><button type="button" key={f.id} aria-pressed={state.focus===f.id} className={"focus-option focus-"+f.id+(state.focus===f.id?" selected":"")} onClick={()=>update(s=>setFocus(s,f.id))}>{f.label}</button>)}</div>
        <p className="muted-text small-copy">Suggestions adapt to your time. You can stop or choose another task whenever you like.</p>
      </section>
      <div className="mission-metrics">
        <div className="stat-card"><span>Self-reviewed missions</span><strong>{state.reviewed?1:0} / {available}</strong></div>
        <div className="stat-card"><span>Saved drafts</span><strong>{tasks.filter(t=>state.records[t.id].draft.trim()).length}</strong></div>
        <div className="stat-card"><span>Skill assessment</span><strong>Not assessed</strong></div>
      </div>
      </>}
      <section className="mission-library" aria-labelledby="library-heading">
        <div className="panel-header"><h3 id="library-heading">Case files</h3><Link className="link-button" href="/cases">Browse all</Link></div>
        <div className="mission-cards">{caseLibrary.map(c=><article key={c.id} className={"mission-card theme-"+c.theme}>
          <div className="mission-card-top"><span>{c.id.toUpperCase()}</span><span>{c.difficulty}</span></div>
          <h4>{c.title}</h4><p>{c.practiceArea}</p><Link href={"/cases/"+c.id} className="mission-card-link">{c.available?"Open case":"Preview case"} <span aria-hidden="true">→</span></Link>
        </article>)}</div>
      </section>
      <div className="lab-links"><Link href="/research">Research practice →</Link><Link href="/progress">My skill journey →</Link><Link href="/completion">Training record →</Link></div>
    </section>
  </main>
}

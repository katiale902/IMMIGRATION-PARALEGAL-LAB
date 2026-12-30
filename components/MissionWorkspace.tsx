"use client";
import {useState} from "react";
import Link from "next/link";
import LabNav from "./LabNav";
import {caseLibrary} from "@/lib/data";
import {tasks,reviewChecks,completeCount,markComplete,saveDraft,finishReview,reopenReview,MAX_DRAFT,nextTask} from "@/lib/training";
import {useTraining} from "@/lib/use-training";
const evidence=[
  ["DOC 001 · Passport","Mexican passport with biographical information and travel-related stamps; exact U.S. entry date unclear."],
  ["DOC 002 · Marriage certificate","September 17, 2022 · Marriage of Maria and Daniel Hernandez."],
  ["DOC 003 · Airline confirmation","June 11, 2019 · Flight from Mexico to Houston. Travel evidence only."],
  ["DOC 004 · Client statement","Undated · Client remembers airport inspection near June 2019. Exact date unknown."],
  ["DOC 005 · Employment record","August 2019 · Employment began in Texas; does not establish the circumstances of entry."],
];
export default function MissionWorkspace({initialTask}:{initialTask?:string}){
  const {state,ready,error,update}=useTraining();
  const [selected,setSelected]=useState(initialTask??"");
  const [hints,setHints]=useState<Record<string,boolean>>({});
  const [checks,setChecks]=useState<boolean[]>(reviewChecks.map(()=>false));
  const [saved,setSaved]=useState("");
  // Keep unsaved text visible if local storage rejects the write.
  const [unsaved,setUnsaved]=useState<Record<string,string>>({});
  const chosen=tasks.find(t=>t.id===selected);
  const current=chosen??nextTask(state)??tasks[0];
  const review=selected==="review"||(!selected&&completeCount(state)===tasks.length);
  const completed=completeCount(state);
  const draft=unsaved[current.id]??state.records[current.id].draft;
  function choose(id:string){setSelected(id);setSaved("");}
  function edit(value:string){
    const ok=update(s=>saveDraft(s,current.id,value));
    setUnsaved(old=>{const next={...old};if(ok)delete next[current.id];else next[current.id]=value;return next});
    setSaved(ok?"Draft saved on this device":"Unsaved draft — copy your text before leaving");
  }
  function complete(){
    if(unsaved[current.id]!==undefined || !draft.trim())return;
    if(update(s=>markComplete(s,current.id))){setSaved("Work product marked complete.");const next=tasks.find(t=>t.id!==current.id&&!state.records[t.id].complete);setSelected(next?.id??"review");setChecks(reviewChecks.map(()=>false));}
  }
  return <main className="page-layout lab-layout"><LabNav active="/cases"/><section className="page-main mission-home">
    <Link href="/cases/case-001" className="link-button">← Case briefing</Link>
    <header className="topbar"><div><h2>The Missing Entry Record</h2><p className="body-copy">CASE 001 · Fictional family immigration file</p></div><span className="local-label">{ready?completed+" / "+tasks.length+" complete":"Loading…"}</span></header>
    {error&&<p role="alert" className="save-error">{error}</p>}
    {!ready?<p role="status">{error?"Training record unavailable.":"Loading saved mission…"}</p>:<>
      <nav aria-label="Mission tasks" className="mission-tabs">{tasks.map((t,i)=><button key={t.id} onClick={()=>choose(t.id)} aria-pressed={!review&&current.id===t.id} className={"task-tab task-tone-"+i}>{state.records[t.id].complete?"✓ ":""}{t.area}</button>)}<button aria-pressed={review} className="task-tab task-review" onClick={()=>choose("review")}>Self-review</button></nav>
      <div className="mission-workspace">
        <section className="panel task-editor">
          {review?<><h3>Self-review</h3><p className="body-copy">This is your own review, not an attorney decision or AI assessment.</p>
            {completed!==tasks.length?<p>{tasks.length-completed} work products remaining. Finish each task to unlock the review checklist.</p>:state.reviewed?<><p className="review-success">Mission self-review complete.</p><button className="secondary-button" onClick={()=>{if(update(reopenReview))setChecks(reviewChecks.map(()=>false));}}>Reopen review</button></>:<>
            <div className="completion-checklist">{reviewChecks.map((check,i)=><label key={check} className="check-row"><input type="checkbox" checked={checks[i]} onChange={e=>setChecks(old=>old.map((v,j)=>j===i?e.target.checked:v))}/>{check}</label>)}</div>
            <button className="primary-button" disabled={!checks.every(Boolean)} onClick={()=>update(s=>finishReview(s,checks))}>Finish self-review</button></>}
            <h4>Saved work products</h4>{tasks.map(t=><details className="evidence-entry" key={t.id}><summary>{t.title} {state.records[t.id].complete?"· Complete":"· Draft"}</summary><p className="draft-preview">{state.records[t.id].draft||"No draft yet."}</p></details>)}
          </>:<>
            <div className="panel-header"><h3>{current.title}</h3><span className="local-label">{current.minutes} min estimate</span></div>
            <p className="body-copy">{current.prompt}</p>
            <button type="button" className="hint-button" aria-expanded={Boolean(hints[current.id])} onClick={()=>setHints(old=>({...old,[current.id]:!old[current.id]}))}>{hints[current.id]?"Hide hint":"Show a hint"}</button>
            {hints[current.id]&&<p className="note-box">{current.hint}</p>}
            <label className="field-label" htmlFor="mission-draft">Your work product</label>
            <textarea id="mission-draft" className="text-area tall" value={draft} maxLength={MAX_DRAFT} onChange={e=>edit(e.target.value)} placeholder="Write your notes from the fictional evidence…" />
            <p className="small-copy muted-text" role="status">{saved||"Drafts save automatically on this browser."}</p>
            <div className="mission-editor-actions"><button className="primary-button" type="button" disabled={!draft.trim()||unsaved[current.id]!==undefined} onClick={complete}>{state.records[current.id].complete?"Continue to next task":"Mark work product complete"}</button><Link href="/" className="secondary-button">Pause for now</Link></div>
          </>}
        </section>
        <aside className="panel evidence-panel"><h3>Case evidence</h3><p className="muted-text small-copy">Synthetic document summaries, not actual legal records.</p>
          {evidence.map(([title,description])=><details className="evidence-entry" key={title}><summary>{title}</summary><p>{description}</p></details>)}
          <details className="evidence-entry"><summary>Case facts and uncertainty</summary><ul className="compact-list">{caseLibrary[0].facts.map(f=><li key={f}>{f}</li>)}</ul></details>
        </aside>
      </div>
    </>}
  </section></main>
}

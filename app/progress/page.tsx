"use client";
import Link from "next/link";
import LabNav from "@/components/LabNav";
import {tasks,completeCount} from "@/lib/training";
import {useTraining} from "@/lib/use-training";
export default function ProgressPage(){
  const {state,ready,error}=useTraining();
  return <main className="page-layout lab-layout"><LabNav active="/progress"/><section className="page-main mission-home">
    <header className="topbar"><div><h2>My skill journey</h2><p className="body-copy">Practice milestones, not verified competency scores.</p></div></header>
    {error&&<p role="alert" className="save-error">{error}</p>}
    {ready?<><div className="panel"><h3>Case 001 · The Missing Entry Record</h3><progress className="journey-progress" aria-label="Self-reported work products complete" max={tasks.length} value={completeCount(state)}/><p>{completeCount(state)} of {tasks.length} work products complete · {state.reviewed?"Self-reviewed":"Not yet self-reviewed"}</p></div>
    <div className="mission-cards library-full">{tasks.map((t,i)=><article key={t.id} className={"mission-card theme-"+["family","evidence","research","review"][i]}><h3>{t.area}</h3><p>{t.title}</p><p>{state.records[t.id].complete?"Work product complete · self-reported":state.records[t.id].draft?"Draft started":"Not started"}</p><Link className="mission-card-link" href={"/cases/case-001/workspace?task="+t.id}>View practice →</Link></article>)}</div>
    <p className="muted-text">No attorney or AI assessment has occurred. Completion does not establish professional competence.</p></>:<p role="status">{error?"Training record unavailable.":"Loading your work…"}</p>}
  </section></main>
}

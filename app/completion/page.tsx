"use client";
import Link from "next/link";
import {useState} from "react";
import LabNav from "@/components/LabNav";
import {useTraining} from "@/lib/use-training";
import {completeCount,tasks} from "@/lib/training";
export default function CompletionPage(){
  const {state,ready,error}=useTraining();
  const [name,setName]=useState("");
  const isComplete=ready&&state.reviewed&&!error;
  return <main className="page-layout lab-layout"><LabNav active="/completion"/><section className="page-main mission-home">
    <header className="topbar"><div><h2>Training record</h2><p className="body-copy">A printable record of one self-reviewed fictional case, not a professional credential.</p></div></header>
    {error&&<p className="save-error" role="alert">{error}</p>}
    <div className="completion-layout">
      <section className="panel completion-panel"><h3>Case 001 · Training milestone</h3>
        <p>{ready?completeCount(state)+" of "+tasks.length+" work products complete":"Loading saved activity…"}</p>
        <p>{ready&&state.reviewed?"Self-review completed.":"Self-review not complete."}</p>
        <Link className="link-button" href="/cases/case-001/workspace?task=review">Review your work →</Link>
        <label className="field-label" htmlFor="training-name">Name on record (optional)</label>
        <input id="training-name" className="text-input" maxLength={80} value={name} onChange={e=>setName(e.target.value)} placeholder="Trainee name"/>
        <p className="muted-text small-copy">The name is not stored or sent anywhere by this page.</p>
      </section>
      {isComplete?<section className="certificate" aria-labelledby="record-title"><div className="certificate-inner">
        <h3 id="record-title">Simulated Case Training Record</h3><p className="certificate-name">{name.trim()||"Trainee"}</p>
        <p className="certificate-intro">Self-reported completion and self-review of Case 001: The Missing Entry Record, including four fictional work products.</p>
        <p className="certificate-disclaimer"><strong>Educational record only.</strong> Not independently assessed, attorney-reviewed, licensed, certified or proof of professional readiness. Does not authorize legal services.</p>
        <button className="primary-button print-button" type="button" onClick={()=>window.print()}>Print / Save as PDF</button>
      </div></section>:<section className="panel"><h3>Record not yet available</h3><p>Finish the four work products and self-review to unlock the educational record.</p></section>}
    </div>
  </section></main>
}

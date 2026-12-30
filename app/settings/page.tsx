"use client";
import LabNav from "@/components/LabNav";
import {focusOptions,setFocus} from "@/lib/training";
import {useTraining} from "@/lib/use-training";
export default function SettingsPage(){
  const {state,ready,error,update}=useTraining();
  return <main className="page-layout lab-layout"><LabNav active="/settings"/><section className="page-main mission-home">
    <header className="topbar"><div><h2>Workspace settings</h2><p className="body-copy">Choose how you want to practice.</p></div></header>
    {error&&<p role="alert" className="save-error">{error}</p>}
    <section className="panel"><h3>Focus preference</h3>{ready?<div className="focus-choices">{focusOptions.map(f=><button type="button" key={f.id} aria-pressed={state.focus===f.id} className={"focus-option focus-"+f.id+(state.focus===f.id?" selected":"")} onClick={()=>update(s=>setFocus(s,f.id))}>{f.label}</button>)}</div>:<p>Saved preference not available yet.</p>}<p className="muted-text">Changes are saved automatically on this browser.</p></section>
    <section className="panel"><h3>Data and privacy</h3><p className="body-copy">This first version uses unencrypted browser storage. Your saved work is not synchronized, professionally assessed, or linked to an account. Clearing site data can remove your drafts. Use fictional information only.</p><p className="muted-text">No AI provider or cloud database is connected. Export and backup tools are planned.</p></section>
  </section></main>
}

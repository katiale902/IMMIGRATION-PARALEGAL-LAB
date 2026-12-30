import Link from "next/link";
import LabNav from "@/components/LabNav";
import {trainingModules} from "@/lib/data";
export default function ResearchPage(){
  return <main className="page-layout lab-layout"><LabNav active="/research"/><section className="page-main mission-home">
    <header className="topbar"><div><h2>Research practice</h2><p className="body-copy">Distinguish observed facts, verified sources and unresolved questions.</p></div></header>
    <section className="panel"><h3>Current research exercise</h3><p className="body-copy">In Case 001, identify what the documents do and do not establish, and formulate follow-up questions for attorney review. Write your notes in the case workspace.</p><Link className="primary-button" href="/cases/case-001/workspace?task=evidence">Open evidence exercise</Link></section>
    <section className="panel"><h3>Research process</h3><ol className="research-steps"><li>Write a specific research question.</li><li>Locate primary sources and record citation, URL and access date.</li><li>Distinguish what has been verified from what remains uncertain.</li><li>Record questions requiring attorney judgment.</li></ol><p className="muted-text">A dedicated saved research log and source verification tools are planned, not yet available. No legal advice or automated research is provided.</p></section>
    <section className="panel"><h3>Curriculum topics · preview</h3><ul className="module-list">{trainingModules.map(m=><li key={m}>{m}</li>)}</ul></section>
  </section></main>
}

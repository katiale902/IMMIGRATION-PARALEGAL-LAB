import Link from "next/link";
import {notFound} from "next/navigation";
import LabNav from "@/components/LabNav";
import {caseLibrary} from "@/lib/data";
export default function CaseDetailPage({params}:{params:{caseId:string}}){
  const c=caseLibrary.find(x=>x.id===params.caseId);if(!c)notFound();
  return <main className="page-layout lab-layout"><LabNav active="/cases"/><section className="page-main mission-home">
    <Link className="link-button" href="/cases">← Case files</Link>
    <header className={"case-banner theme-"+c.theme}><p>{c.id.toUpperCase()} · {c.difficulty}</p><h2>{c.title}</h2><p>{c.practiceArea}</p></header>
    <section className="panel"><h3>Case briefing</h3><p className="body-copy">{c.summary}</p><ul className="bullet-list">{c.objectives.map(o=><li key={o}>{o}</li>)}</ul></section>
    {c.available?<><section className="panel"><h3>Mission objectives</h3><ul className="task-list">{c.tasks.map(t=><li key={t}>{t}</li>)}</ul></section><Link className="primary-button" href={"/cases/"+c.id+"/workspace"}>Open mission</Link></>:<section className="panel"><h3>Preview only</h3><p>This case is not yet connected to saved assignments. Start Case 001 to practice the full workflow.</p><Link href="/cases/case-001" className="primary-button">Start Case 001</Link></section>}
  </section></main>
}

import Link from "next/link";
import LabNav from "@/components/LabNav";
import {caseLibrary} from "@/lib/data";
export default function CasesPage(){
  return <main className="page-layout lab-layout"><LabNav active="/cases"/><section className="page-main mission-home">
    <header className="topbar"><div><h2>Case files</h2><p className="body-copy">One interactive mission, three previews. More cases are being prepared.</p></div></header>
    <div className="mission-cards library-full">{caseLibrary.map(c=><article key={c.id} className={"mission-card theme-"+c.theme}><div className="mission-card-top"><span>{c.id.toUpperCase()}</span><span>{c.difficulty}</span></div><h3>{c.title}</h3><p>{c.practiceArea}</p><p>{c.summary}</p><ul className="compact-list">{c.objectives.map(o=><li key={o}>{o}</li>)}</ul><Link className="mission-card-link" href={"/cases/"+c.id}>{c.available?"Open case":"Preview · not interactive"} →</Link></article>)}</div>
  </section></main>
}

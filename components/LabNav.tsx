import Link from "next/link";
const links=[["/","Dashboard"],["/cases","Case files"],["/research","Research"],["/progress","Skill journey"],["/completion","Finish line"],["/settings","Settings"]];
export default function LabNav({active}:{active:string}){
  return <aside className="sidebar lab-sidebar">
    <Link href="/" className="brand-block brand-link"><div className="brand-mark" aria-hidden="true">IP</div><div><h1>Immigration<br/>Paralegal Lab</h1><p className="lab-brand-caption">Training workspace</p></div></Link>
    <nav className="nav" aria-label="Training navigation">
      {links.map(([href,label])=><Link key={href} href={href} aria-current={active===href?"page":undefined} className={active===href?"nav-item active":"nav-item"}>{label}</Link>)}
    </nav>
    <div className="mini-card"><h3>Fictional training only</h3><p>Practice at your pace. No real client records, legal advice or professional certification.</p></div>
  </aside>
}

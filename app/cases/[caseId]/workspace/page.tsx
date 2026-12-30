import {notFound,redirect} from "next/navigation";
import {caseLibrary} from "@/lib/data";
import MissionWorkspace from "@/components/MissionWorkspace";
export default function CaseWorkspacePage({params,searchParams}:{params:{caseId:string};searchParams:{task?:string|string[]}}){
  const c=caseLibrary.find(x=>x.id===params.caseId);if(!c)notFound();
  if(!c.available)redirect("/cases/"+c.id);
  const task=typeof searchParams.task==="string"?searchParams.task:undefined;
  return <MissionWorkspace initialTask={task}/>;
}

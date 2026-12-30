// Local, fictional training only. No AI grading or legal determinations.
export type Focus = "low" | "moderate" | "high";
export type MissionTask = { id: string; title: string; prompt: string; hint: string; minutes: number; area: string };
export const tasks: readonly MissionTask[] = [
  { id: "facts", title: "Separate facts from assumptions", area: "Client intake", minutes: 5,
    prompt: "Summarize the client’s reported entry and the facts established by the supplied records. Label each statement as documented, client-reported, or unknown.",
    hint: "A document showing a flight is evidence of travel, not proof of what happened at inspection." },
  { id: "timeline", title: "Build the chronology", area: "Timeline", minutes: 15,
    prompt: "Write the major events in order. Include their source and distinguish exact dates from approximate information.",
    hint: "Compare the dates on the airline confirmation, employment record and marriage certificate with the client’s recollection." },
  { id: "evidence", title: "Find what is missing", area: "Evidence review", minutes: 15,
    prompt: "List missing or conflicting evidence, explain what it could establish and propose follow-up questions. Do not invent a document or fact.",
    hint: "Focus on the circumstances of the entry event and what the existing records cannot establish." },
  { id: "memo", title: "Prepare attorney-facing notes", area: "Attorney review", minutes: 30,
    prompt: "Prepare a brief factual summary with supporting sources, unresolved questions, missing evidence and matters for attorney judgment. Do not recommend an immigration outcome.",
    hint: "Separate established facts, uncertainty, and questions requiring attorney review." },
];
export const reviewChecks = [
  "I distinguished documents from client-reported information.",
  "I preserved approximate dates and unresolved uncertainty.",
  "I identified missing evidence without inventing facts.",
  "I separated factual organization from attorney judgment.",
] as const;
export const focusOptions: readonly {id: Focus; label: string; minutes: number}[] = [
  {id:"low",label:"Low · 5 min",minutes:5},
  {id:"moderate",label:"Moderate · 15 min",minutes:15},
  {id:"high",label:"High · 30 min",minutes:30},
];
type TaskRecord = {draft: string; complete: boolean};
export type TrainingState = { version: 1; focus: Focus; records: Record<string, TaskRecord>; reviewed: boolean };
export const STORAGE_KEY = "immigration-paralegal-lab-training-v1";
export const MAX_DRAFT = 16000;
export function initialState(): TrainingState {
  return {version:1,focus:"low",records:Object.fromEntries(tasks.map(t=>[t.id,{draft:"",complete:false}])),reviewed:false};
}
export function parseState(raw: string | null): TrainingState {
  if(raw===null) return initialState();
  const value: unknown = JSON.parse(raw);
  if(!value || typeof value!=="object") throw Error("Invalid training record");
  const v=value as TrainingState;
  if(v.version!==1 || !focusOptions.some(f=>f.id===v.focus) || typeof v.reviewed!=="boolean" ||
    !v.records || typeof v.records!=="object" || Object.keys(v.records).length!==tasks.length)
    throw Error("Invalid training record");
  const records: Record<string,TaskRecord>={};
  for(const t of tasks){
    const r=v.records[t.id];
    if(!r || typeof r.draft!=="string" || r.draft.length>MAX_DRAFT || typeof r.complete!=="boolean" ||
       (r.complete&&!r.draft.trim())) throw Error("Invalid task record");
    records[t.id]={draft:r.draft,complete:r.complete};
  }
  if(v.reviewed && !tasks.every(t=>records[t.id].complete)) throw Error("Invalid review record");
  return {version:1,focus:v.focus,records,reviewed:v.reviewed};
}
export function completeCount(s:TrainingState){return tasks.filter(t=>s.records[t.id].complete).length;}
export function nextTask(s:TrainingState){
  const pending=tasks.filter(t=>!s.records[t.id].complete);
  const max=focusOptions.find(f=>f.id===s.focus)!.minutes;
  return pending.find(t=>t.minutes<=max) ?? pending[0];
}
export function setFocus(s:TrainingState,focus:Focus):TrainingState{return {...s,focus};}
export function saveDraft(s:TrainingState,id:string,draft:string):TrainingState{
  if(!tasks.some(t=>t.id===id)||draft.length>MAX_DRAFT) throw Error("Invalid draft");
  if(s.records[id].draft===draft)return s;
  return {...s,reviewed:false,records:{...s.records,[id]:{draft,complete:false}}};
}
export function markComplete(s:TrainingState,id:string):TrainingState{
  if(!tasks.some(t=>t.id===id)||!s.records[id].draft.trim())throw Error("Write a draft before marking a task complete.");
  return {...s,records:{...s.records,[id]:{...s.records[id],complete:true}}};
}
export function finishReview(s:TrainingState,checks:readonly boolean[]):TrainingState{
  if(completeCount(s)!==tasks.length||checks.length!==reviewChecks.length||!checks.every(x=>x===true))
    throw Error("Complete all tasks and review checks first.");
  return {...s,reviewed:true};
}
export function reopenReview(s:TrainingState):TrainingState{return {...s,reviewed:false};}

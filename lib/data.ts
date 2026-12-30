export type CaseItem = {
  id:string; title:string; practiceArea:string; difficulty:"Beginner"|"Intermediate"|"Advanced";
  available:boolean; theme:"family"|"evidence"|"research"|"review";
  summary:string; objectives:string[]; tasks:string[]; facts:string[];
};
// Case 001 follows cases/CASE_001.md and evaluation/CASE_001_EVALUATION.md,
// rather than the separate root-level CASE_001.md scenario.
export const caseLibrary:CaseItem[]=[
  {id:"case-001",title:"The Missing Entry Record",practiceArea:"Family immigration",difficulty:"Beginner",available:true,theme:"family",
   summary:"A fictional family immigration file has a missing entry record. Organize the evidence, preserve uncertainty, and prepare questions for attorney review.",
   objectives:["Distinguish documented facts from client reports","Construct a source-backed chronology","Identify missing evidence","Prepare attorney-facing notes"],
   tasks:["Separate facts from assumptions","Build the chronology","Find what is missing","Prepare attorney-facing notes"],
   facts:["Client Maria Hernandez reports entering the U.S. around June 2019; exact date and entry circumstances are unverified.","Airline confirmation shows travel from Mexico to Houston on June 11, 2019; it does not establish what occurred after arrival.","Employment record indicates employment beginning in Texas in August 2019.","Marriage certificate records marriage to Daniel Hernandez on September 17, 2022."]},
  {id:"case-004",title:"Request for Evidence Review",practiceArea:"Evidence review",difficulty:"Advanced",available:false,theme:"evidence",summary:"Fictional request for evidence: identify requests, gaps and discrepancies, and prepare an attorney-facing response plan.",objectives:["Evidence organization","Quality control"],tasks:[],facts:[]},
  {id:"case-007",title:"The Missing Evidence Packet",practiceArea:"Family immigration · RFE",difficulty:"Intermediate",available:false,theme:"research",summary:"Practice evidence-gap identification, fictional deadline tracking, and attorney escalation.",objectives:["Research-question formulation","Document organization"],tasks:[],facts:[]},
  {id:"case-010",title:"The Prior Arrest",practiceArea:"Attorney escalation",difficulty:"Advanced",available:false,theme:"review",summary:"Practice sensitive-fact intake, document review and careful attorney escalation.",objectives:["Source verification","Fact gathering"],tasks:[],facts:[]},
];
export const trainingModules=["Immigration system","Family immigration","Employment immigration","Legal research","Client intake","Document review","Timeline construction","Attorney escalation"];

export type CaseItem = {
  id: string;
  title: string;
  practiceArea: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  status: "Ready to start" | "In progress" | "Needs review";
  summary: string;
  objectives: string[];
  tasks: string[];
  facts: string[];
};

export const caseLibrary: CaseItem[] = [
  {
    id: "case-001",
    title: "Case 001",
    practiceArea: "Family-based adjustment",
    difficulty: "Beginner",
    status: "Ready to start",
    summary: "A fictional married couple requires help organizing a family immigration file and identifying missing evidence.",
    objectives: [
      "Review client facts and timelines",
      "Identify key eligibility issues",
      "Create a clear evidence checklist",
      "Draft an attorney-facing summary",
    ],
    tasks: [
      "Review the marital timeline",
      "Confirm residency and travel facts",
      "List missing evidence",
      "Prepare a final case summary",
    ],
    facts: [
      "Client entered the U.S. in 2019",
      "Marriage date is recorded as 2021",
      "Children were born in 2022 and 2024",
      "Passport and birth certificates are available",
    ],
  },
  {
    id: "case-004",
    title: "Case 004",
    practiceArea: "RFE review",
    difficulty: "Intermediate",
    status: "In progress",
    summary: "A fictional employer-sponsored petition has triggered a request for evidence. The trainee must sort facts and identify gaps.",
    objectives: [
      "Diagnose the RFE issue",
      "Match facts to the requested documents",
      "Spot missing evidence",
      "Create a compliance checklist",
    ],
    tasks: [
      "Review the RFE notice",
      "Map documents to request items",
      "Flag uncertain facts",
      "Draft a response plan",
    ],
    facts: [
      "The employer is a technology firm",
      "The beneficiary has a degree from 2020",
      "Compensation is above the prevailing wage",
      "The RFE requests evidence of specialty occupation",
    ],
  },
  {
    id: "case-007",
    title: "Case 007",
    practiceArea: "Naturalization",
    difficulty: "Advanced",
    status: "Needs review",
    summary: "The trainee evaluates a naturalization file and must reconcile travel, residence, and eligibility based on a complicated fact pattern.",
    objectives: [
      "Check continuous residence",
      "Identify possible issues",
      "Review timeline consistency",
      "Escalate unresolved facts",
    ],
    tasks: [
      "Identify the qualifying period",
      "Check absences and travel records",
      "Confirm good moral character issues",
      "Prepare the final recommendation",
    ],
    facts: [
      "Client was absent for 43 days in 2022",
      "Residence changed in early 2023",
      "Multiple trips were taken to family events",
      "Employment records are largely complete",
    ],
  },
  {
    id: "case-010",
    title: "Case 010",
    practiceArea: "Employment immigration",
    difficulty: "Advanced",
    status: "Needs review",
    summary: "This case focuses on employer sponsorship and evidence organization for a complex petition file.",
    objectives: [
      "Review business and job requirements",
      "Organize supporting evidence",
      "Assess whether all issues are addressed",
      "Prepare final attorney-ready notes",
    ],
    tasks: [
      "Review job duties",
      "Check salary and qualification records",
      "Flag missing supporting documents",
      "Prepare a summary memo",
    ],
    facts: [
      "Occupation changed mid-year",
      "Employment history is partially documented",
      "New evidence is still being collected",
      "The case file contains conflicting dates",
    ],
  },
];

export const trainingModules = [
  "Immigration system",
  "Family immigration",
  "Employment immigration",
  "Legal research",
  "Client intake",
  "Document review",
  "Timeline construction",
  "Attorney escalation",
];

export const skillSummary = [
  { skill: "Issue spotting", level: 3, total: 4 },
  { skill: "Document review", level: 4, total: 4 },
  { skill: "Legal research", level: 2, total: 4 },
  { skill: "Case management", level: 3, total: 4 },
  { skill: "Attorney escalation", level: 3, total: 4 },
];

export const activityFeed = [
  "Updated timeline for Case 004",
  "Completed research notes for Case 001",
  "Reviewed missing evidence checklist",
  "Scheduled attorney escalation review",
];

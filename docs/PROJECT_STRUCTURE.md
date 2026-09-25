# Immigration Paralegal Lab — Project Structure

## Purpose

This document defines the planned file and folder structure for the Immigration Paralegal Lab.

The structure should keep the application organized as it grows while remaining simple enough for a single developer to maintain.

---

# 1. Root Directory

The project will eventually look approximately like this:

```text
immigration-paralegal-lab/
│
├── app/
│
├── components/
│
├── lib/
│
├── prompts/
│
├── cases/
│
├── data/
│
├── docs/
│
├── prisma/
│
├── public/
│
├── tests/
│
├── .env.example
├── .gitignore
├── CURRICULUM.md
├── EVALUATION_RUBRIC.md
├── README.md
├── package.json
├── tsconfig.json
└── ...
2. App Directory
The app directory contains the Next.js application routes and pages.

Planned structure:

app/
│
├── page.tsx
│
├── cases/
│   ├── page.tsx
│   └── [caseId]/
│       ├── page.tsx
│       ├── workspace/
│       │   └── page.tsx
│       ├── submit/
│       │   └── page.tsx
│       └── evaluation/
│           └── page.tsx
│
├── progress/
│   └── page.tsx
│
├── remediation/
│   └── page.tsx
│
├── settings/
│   └── page.tsx
│
└── api/
    └── ...

3. Dashboard
File:

app/page.tsx

Purpose:

The main dashboard.

It will eventually display:

Cases completed

Cases in progress

Current skills

Recent evaluation

Recommended training

Remediation

Initial version:

Keep it simple.

The first dashboard only needs to prove that the application loads successfully.

4. Case Library
File:

app/cases/page.tsx

Purpose:

Display available training cases.

Features:

Case cards

Difficulty

Practice area

Status

Start button

5. Case Introduction
File:

app/cases/[caseId]/page.tsx

Purpose:

Display information about an individual case before the trainee begins.

6. Case Workspace
File:

app/cases/[caseId]/workspace/page.tsx

Purpose:

Primary casework environment.

The workspace eventually contains:

Overview

Client

Documents

Facts

Timeline

Issues

Research

Deadlines

Escalation

Communication

QC

AI Supervisor

7. Submission
File:

app/cases/[caseId]/submit/page.tsx

Purpose:

Allow the trainee to review and submit completed work.

8. Evaluation
File:

app/cases/[caseId]/evaluation/page.tsx

Purpose:

Display AI evaluation and skill assessment.

9. Progress
File:

app/progress/page.tsx

Purpose:

Display the trainee's skill development.

10. Remediation
File:

app/remediation/page.tsx

Purpose:

Display targeted exercises generated from weaknesses.

11. Settings
File:

app/settings/page.tsx

Purpose:

Application settings.

Initial settings may include:

Theme

AI configuration

Training preferences

Data management

12. Components Directory
Reusable UI components belong here.

Planned structure:

components/
│
├── layout/
│   ├── Sidebar.tsx
│   ├── Header.tsx
│   └── AppShell.tsx
│
├── dashboard/
│   ├── DashboardStats.tsx
│   ├── RecentEvaluation.tsx
│   └── RecommendedCase.tsx
│
├── cases/
│   ├── CaseCard.tsx
│   ├── CaseList.tsx
│   └── CaseHeader.tsx
│
├── workspace/
│   ├── CaseNavigation.tsx
│   ├── SaveStatus.tsx
│   └── WorkspaceLayout.tsx
│
├── documents/
│   ├── DocumentCard.tsx
│   └── DocumentList.tsx
│
├── facts/
│   ├── FactTable.tsx
│   └── FactForm.tsx
│
├── timeline/
│   ├── Timeline.tsx
│   └── TimelineEventForm.tsx
│
├── issues/
│   ├── IssueCard.tsx
│   └── IssueForm.tsx
│
├── research/
│   ├── ResearchCard.tsx
│   └── ResearchForm.tsx
│
├── escalation/
│   └── EscalationForm.tsx
│
├── communication/
│   └── CommunicationForm.tsx
│
├── qc/
│   └── QCChecklist.tsx
│
├── ai/
│   ├── AIChat.tsx
│   ├── HintSelector.tsx
│   └── AIMessage.tsx
│
└── progress/
    ├── SkillCard.tsx
    └── SkillProgress.tsx

13. Component Principle
Components should generally have one clear responsibility.

For example:

CaseCard.tsx

should display a case card.

It should not also:

Perform database queries

Call the AI

Modify unrelated case data

Handle authentication

Keep responsibilities separated.

14. Lib Directory
The lib directory contains reusable application logic.

Planned structure:

lib/
│
├── db.ts
├── ai.ts
├── cases.ts
├── evaluation.ts
├── skills.ts
├── validation.ts
└── utils.ts

15. Database Connection
File:

lib/db.ts

Purpose:

Provide the application's database connection.

Eventually this will use Prisma.

16. AI Service
File:

lib/ai.ts

Purpose:

Provide a single interface between the application and the AI provider.

The rest of the application should not need to know which AI company is being used.

Conceptually:

Application
     ↓
lib/ai.ts
     ↓
AI Provider

17. Case Logic
File:

lib/cases.ts

Purpose:

Handle case-related operations.

Examples:

Load case

List cases

Determine case status

Track progress

18. Evaluation Logic
File:

lib/evaluation.ts

Purpose:

Handle:

Submission evaluation

Skill scoring

Feedback

Remediation recommendations

19. Skills Logic
File:

lib/skills.ts

Purpose:

Handle:

Skill levels

Skill history

Skill trends

Remediation triggers

20. Validation
File:

lib/validation.ts

Purpose:

Validate application data.

Examples:

Required fields

Case IDs

Submission structure

Research records

Timeline records

21. Prompts Directory
The AI instructions will eventually be stored here.

Planned structure:

prompts/
│
├── system/
│   ├── supervisor.md
│   └── safety.md
│
├── training/
│   ├── guided.md
│   ├── independent.md
│   └── simulation.md
│
├── evaluation/
│   ├── submission-review.md
│   └── skill-assessment.md
│
└── remediation/
    └── exercise-generation.md

22. Cases Directory
Training cases remain human-readable.

Structure:

cases/
│
├── CASE_001.md
├── CASE_002.md
├── CASE_003.md
├── CASE_004.md
├── CASE_005.md
├── CASE_006.md
├── CASE_007.md
├── CASE_008.md
├── CASE_009.md
├── CASE_010.md
├── CASE_011.md
└── CASE_012.md

23. Case Authoring Principle
A case should be understandable to a human without requiring the application.

Each case should contain:

Metadata

Scenario

Client

People

Documents

Facts

Assignment

Training objectives

Hidden evaluation targets

24. Data Directory
The data directory can contain non-sensitive static data.

Potential contents:

data/
│
├── skills.json
├── case-index.json
└── configuration.json

The exact use of this directory will depend on the final implementation.

25. Prisma Directory
Eventually:

prisma/
│
├── schema.prisma
└── migrations/

schema.prisma will define the database structure.

26. Public Directory
The public directory contains static assets.

Examples:

public/
│
├── logo.svg
├── icons/
└── images/

The MVP should keep this directory small.

27. Tests Directory
Testing structure:

tests/
│
├── unit/
├── integration/
├── ai/
└── fixtures/

28. AI Tests
The tests/ai directory should eventually contain tests for:

Hallucinated citations

Unsupported legal conclusions

Fact classification

Issue spotting

Escalation

Currentness warnings

Overconfidence

Fabricated facts

29. Fixtures
Fixtures are controlled test data.

Example:

tests/fixtures/
│
├── case-basic.json
├── case-conflicting-dates.json
└── case-missing-document.json

These allow predictable testing.

30. Environment Files
The project will eventually contain:

.env.local
.env.example

.env.local contains private local configuration.

.env.example contains only variable names and safe placeholder values.

.env.local must never be committed to GitHub.

31. Git Ignore
The project should contain:

.gitignore

It should prevent sensitive or generated files from being committed.

Examples:

.env.local
node_modules/
.next/

32. Documentation
The docs directory contains project specifications.

Current documents include:

docs/
│
├── AI_PROMPTS.md
├── AI_TRAINING_ENGINE.md
├── DATA_MODEL.md
├── EVALUATION_RUBRIC.md
├── MVP.md
├── SCREEN_SPEC.md
├── TECH_STACK.md
└── USER_WORKFLOW.md

Additional documentation can be added as needed.

33. README
File:

README.md

Purpose:

Provide a concise overview of the project.

It should eventually contain:

What the project is

Current status

How to run it

Technology stack

Development instructions

Important legal/training disclaimer

34. Curriculum
File:

CURRICULUM.md

Purpose:

Define the educational progression.

It should remain separate from application code.

This allows the training curriculum to evolve without requiring major software changes.

35. Evaluation Rubric
File:

EVALUATION_RUBRIC.md

Purpose:

Define how trainee work is evaluated.

The application should reference the rubric rather than duplicating evaluation rules throughout the code.

36. Initial Development Order
When coding begins, create files in this order:

Step 1
Project configuration.

Step 2
Root layout.

Step 3
Dashboard.

Step 4
Case library.

Step 5
Case introduction.

Step 6
Case workspace.

Step 7
Reusable UI components.

Step 8
Case loading.

Step 9
Facts and timeline.

Step 10
Issues and research.

Step 11
Submission.

Step 12
AI integration.

Step 13
Evaluation.

Step 14
Progress.

Step 15
Remediation.

37. Initial Coding Milestone
The first code milestone should contain only:

app/
├── page.tsx
├── cases/
│   └── page.tsx
└── cases/
    └── [caseId]/
        └── page.tsx

The trainee should be able to:

Open the application.

See the dashboard.

Open Cases.

Select CASE_001.

See the case introduction.

No database or AI is required for this milestone.

38. Second Coding Milestone
Add:

Case workspace

Documents

Facts

Timeline

Issues

Research

Use static case data initially.

39. Third Coding Milestone
Add:

Local state

Saving

Submission

Evaluation interface

40. Fourth Coding Milestone
Add:

Database

Prisma

Persistent progress

41. Fifth Coding Milestone
Add:

AI service

AI supervisor

Hints

Evaluation

Remediation

42. Development Principle
Do not create every planned file immediately.

Create files when they are needed.

The structure above is an architectural map, not a requirement to build everything at once.

43. Final Principle
The repository should remain understandable to its owner.

A future version of the application may become technically sophisticated, but the project should never become so complicated that the developer cannot understand:

Where the UI lives

Where the data lives

Where AI logic lives

Where prompts live

Where cases live

Where evaluation logic lives

Where tests live

Simple architecture is a feature.

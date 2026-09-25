# Immigration Paralegal Lab — Screen Specification

## Purpose

This document defines the initial screens of the Immigration Paralegal Lab.

The goal is to provide enough detail that the screens can be implemented without redesigning the application from scratch.

---

# 1. Global Layout

The application uses a persistent layout.

Desktop:

```text
+----------------------------------------------------------+
| Logo / App Name                         Settings          |
+----------------+-----------------------------------------+
|                |                                         |
| Dashboard      |                                         |
| Cases          |              Main Content                |
| Progress       |                                         |
|                |                                         |
|                |                                         |
+----------------+-----------------------------------------+
2. Dashboard
Route:

/

Purpose:

Give the trainee an immediate view of their training progress.

Display:

Cases completed

Cases in progress

Current skill profile

Recent evaluation

Recommended case

Remediation exercises

Primary button:

"Continue Training"

Secondary button:

"Browse Cases"

3. Case Library
Route:

/cases

Display case cards.

Each card contains:

Case ID

Title

Practice area

Difficulty

Estimated time

Status

Skills practiced

Example:

CASE_009

The Employment Record Mismatch

Employment-Based Immigration

Advanced

Estimated Time: 90 minutes

Skills:
Document Review
Timeline
Issue Spotting

[Start Case]

Filters:

Difficulty

Practice Area

Status

Skill

4. Case Introduction
Route:

/cases/[caseId]

Before beginning the case, display:

Title

Case ID

Practice area

Difficulty

Estimated time

Training objectives

Instructions

Buttons:

"Start Case"

"Back to Cases"

5. Case Workspace
Route:

/cases/[caseId]/workspace

This is the primary screen.

Layout:

+--------------------------------------------------------------+
| Case Title                                      Save Status   |
+----------------------+----------------------+----------------+
| Case Navigation      | Main Work Area       | AI Supervisor |
|                      |                      |                |
| Overview             |                      |                |
| Client               |                      |                |
| Documents            |                      |                |
| Facts                |                      |                |
| Timeline             |                      |                |
| Issues               |                      |                |
| Research             |                      |                |
| Deadlines            |                      |                |
| Escalation           |                      |                |
| Communication        |                      |                |
| QC                   |                      |                |
+----------------------+----------------------+----------------+

6. Case Navigation
Tabs:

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

The trainee can switch tabs without losing work.

7. Overview Tab
Display:

Case description

Objectives

Difficulty

Estimated time

Current progress

Case instructions

8. Client Tab
Display:

Name

Date of birth

Country of birth

Citizenship

Current location

Family relationships

The trainee should be able to add notes.

9. Documents Tab
Display documents in a list.

Columns:

Document	Category	Date	Status

Clicking a document opens a detail panel.

Detail panel:

Document name

Description

Date

Source

Status

Notes

Related facts

Related issues

10. Facts Tab
Display facts in a table.

Columns:

Fact	Source	Classification	Confidence

Button:

"Add Fact"

Classification:

Verified

Client Reported

Unverified

Unknown

Conflicting

11. Timeline Tab
Display chronological events.

Example:

2019
|
|-- Entry into United States
|
2020
|
|-- Employment begins
|
2021
|
|-- Travel to Colombia
|
2024
|
|-- Marriage
|
2026
|
|-- Government notice

Button:

"Add Event"

12. Issues Tab
Display identified issues.

Each issue card contains:

Title

Description

Status

Related facts

Related documents

Statuses:

Open

Investigating

Resolved

Attorney Review

Button:

"Add Issue"

13. Research Tab
Display research questions.

Each research record contains:

Question

Status

Proposition

Source

Citation

Verification

Notes

Button:

"Add Research"

14. Deadlines Tab
Display:

Deadline

Internal deadline

Source

Status

Notes

Urgent deadlines should be visually distinguishable.

The application should not make legal judgments based solely on deadline proximity.

15. Escalation Tab
Display an attorney-escalation form.

Sections:

Issue
Text area.

Relevant Facts
Text area.

Evidence
Text area.

Missing Information
Text area.

Research Completed
Text area.

Authority
Text area.

Question for Attorney
Text area.

Button:

"Save Escalation"

16. Communication Tab
Allow the trainee to draft:

Document request

Clarification request

Follow-up

Fields:

Type

Subject

Message

Buttons:

"Save Draft"

"Review"

17. QC Tab
Display checklist.

Example:

☐ Facts reviewed
☐ Documents reviewed
☐ Timeline completed
☐ Conflicts identified
☐ Missing information identified
☐ Research documented
☐ Sources verified
☐ Attorney issues identified
☐ Communication reviewed
☐ Deadline checked

Button:

"Run Final QC"

18. AI Supervisor Panel
The AI panel remains visible inside the workspace.

Default state:

AI Supervisor

How can I help?

[Ask a question...]

Quick Actions:

[Give me a hint]

[Help me think through this]

[Review my work]

[What should I check next?]

19. AI Hint Modal
When the trainee clicks:

"Give me a hint"

Display:

Choose Hint Level

Level 1
General direction

Level 2
Focused guidance

Level 3
Specific guidance

The application records the selected level.

20. Submission Screen
Route:

/cases/[caseId]/submit

Display completion checklist.

Example:

Case Submission

✓ Facts
✓ Timeline
✓ Issues
✓ Research
✓ Escalation
✓ Communication
✓ QC

[Submit Case]

If required sections are incomplete:

Display what remains.

Do not silently submit incomplete work.

21. Evaluation Screen
Route:

/cases/[caseId]/evaluation

Display:

Evaluation Summary
Short explanation.

Strengths
Specific strengths.

Missed Issues
Specific issues.

Skill Assessments
Skill	Level	Evidence

Recommended Practice
Specific next steps.

22. Skill Profile Screen
Route:

/progress

Display skill cards.

Example:

Fact Handling

████████░░

Level 4

Strong

Recent trend:
Improving

Each skill should show:

Current level

Previous level

Trend

Evidence

Recommended practice

23. Remediation Screen
Route:

/remediation

Display assigned exercises.

Example:

Skill:
Source Verification

Reason:
Repeated unverified citations

Exercise:
Locate primary authority for three legal propositions.

[Start Exercise]

24. Settings Screen
Route:

/settings

Initial settings:

AI provider configuration

Model selection

Theme

Training preferences

Data management

API keys should never be displayed after being securely stored.

25. Empty States
Every major screen should have a useful empty state.

Example:

No issues yet.

"Start by reviewing the case facts and documents. Add an issue when you identify something requiring further investigation."

Avoid blank screens.

26. Loading States
AI operations should display clear loading states.

Example:

AI Supervisor is reviewing your submission...

The interface should not appear frozen.

27. Error States
If an AI request fails:

Display:

"Something went wrong while contacting the AI service."

Options:

"Try Again"

"Continue Without AI"

The trainee's existing work must remain saved.

28. Save Status
The workspace should show:

Saved

Saving...

Unable to save

Example:

✓ Saved

The trainee should always know whether their work has been saved.

29. Navigation Protection
If the trainee has unsaved changes, the application should warn before leaving when technically appropriate.

30. Accessibility
The interface should support:

Keyboard navigation

Readable text

Adequate contrast

Clear labels

Screen-reader-friendly controls

Visible focus states

31. Visual Design
The application should look like a professional productivity tool.

Preferred characteristics:

Clean

Minimal

Organized

Professional

Information-dense without being cluttered

Avoid:

Excessive animations

Gamification that distracts from learning

Cartoon-style interfaces

Excessive colors

32. Color Semantics
Use consistent meaning.

Green:

Completed / verified

Yellow:

Needs attention / uncertain

Red:

Potentially urgent / unresolved

Blue:

Information / neutral

Color should never be the only indicator.

33. Responsive Design
Desktop is the initial priority.

The application should still remain usable on:

Laptop

Tablet

Mobile

Advanced mobile optimization can occur after MVP.

34. Component Philosophy
Build reusable components.

Examples:

CaseCard

DocumentCard

FactTable

Timeline

IssueCard

ResearchCard

DeadlineCard

EscalationForm

QCChecklist

AIChat

SkillCard

ProgressBar

Avoid duplicating UI code between screens.

35. First UI Milestone
The first interface milestone is:

Dashboard

↓

Case Library

↓

CASE_001 Introduction

↓

Case Workspace

↓

Display Case Information

No AI is required for this milestone.

36. Second UI Milestone
Add:

Documents

Facts

Timeline

Issues

Research

The trainee should be able to organize the case.

37. Third UI Milestone
Add:

Submission

QC

Evaluation

Skill Profile

38. Fourth UI Milestone
Add:

AI Supervisor

Hints

Feedback

Remediation

39. Final MVP Flow
Dashboard
   ↓
Case Library
   ↓
Case Introduction
   ↓
Case Workspace
   ↓
Documents
   ↓
Facts
   ↓
Timeline
   ↓
Issues
   ↓
Research
   ↓
Escalation
   ↓
Communication
   ↓
QC
   ↓
Submit
   ↓
AI Evaluation
   ↓
Skill Profile
   ↓
Remediation
   ↓
Next Case

40. Design Principle
Every screen should answer one question:

"What does the trainee need to do next?"

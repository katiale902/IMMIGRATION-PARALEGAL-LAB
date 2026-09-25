# Immigration Paralegal Lab — Application Screens

## Purpose

This document defines the first version of the application's user interface.

The goal is to create a focused training application rather than a generic chatbot.

The trainee should be able to move naturally through:

Case Selection → Case Work → Submission → Evaluation → Remediation → Progress

---

# 1. Application Navigation

The primary navigation should contain:

- Dashboard
- Cases
- Progress
- Remediation
- Curriculum
- Settings

The navigation should remain simple.

The trainee should always know:

1. Where they are.
2. What case they are working on.
3. What remains incomplete.
4. What they should do next.

---

# 2. Dashboard

Route:

```text
/dashboard
Purpose:

Give the trainee an immediate overview of their training.

Sections:

Welcome

Continue Training

Current Case

Recent Evaluation

Skills

Recommended Practice

Recent Activity

Example:

IMMIGRATION PARALEGAL LAB

Continue Training

CASE_003
Document Analysis Exercise

Progress: 62%

[Continue Case]


Recent Evaluation

CASE_002
Score: 4.1 / 5

Strong:
Document Review

Practice:
Timeline Construction


Recommended

CASE_004
Complicated Family Timeline

Reason:
Additional timeline practice recommended.

3. Cases
Route:

/cases

Purpose:

Display available training cases.

Each case card should display:

Case ID

Title

Practice area

Difficulty

Estimated time

Skills practiced

Status

Example:

CASE_001

The Missing Entry Record

Family-Based Immigration

Beginner
45 minutes

Skills:
Fact Handling
Document Review
Timeline
Issue Spotting

[Start]

4. Case Detail
Route:

/cases/:caseId

Purpose:

Introduce the case before work begins.

Display:

Case Title
Practice Area
Difficulty
Estimated Time

Scenario

Training Objectives

Available Modes

[Guided Mode]
[Independent Mode]
[Simulation Mode]

The trainee must explicitly choose a mode before starting.

5. Case Workspace
Route:

/cases/:caseId/work

This is the primary work environment.

Layout:

------------------------------------------------
Top Bar

CASE_001
The Missing Entry Record

Progress: 62%
------------------------------------------------

Sidebar          Main Workspace

Overview         Current Section
Client
People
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
------------------------------------------------

Bottom

[Save]
[Previous]
[Next]
[Submit Case]
------------------------------------------------

6. Overview Screen
Route:

/cases/:caseId/work/overview

Display:

Assignment

Scenario

Training objectives

Case instructions

Training mode

Estimated time

Case status

The overview should not reveal hidden evaluation targets.

7. Client Screen
Route:

/cases/:caseId/work/client

Display fictional client information.

Example:

Client

Maria Hernandez

Country of Birth
Mexico

Citizenship
Mexico

Location
Texas

Additional Information
...

The UI should visually distinguish factual information from trainee notes.

8. People Screen
Route:

/cases/:caseId/work/people

Display cards for each person.

Example:

Maria Hernandez
Client

Daniel Hernandez
Spouse

Selecting a person opens their available information.

9. Documents Screen
Route:

/cases/:caseId/work/documents

Display documents as cards or rows.

Example:

DOC_001
Birth Certificate

DOC_002
Marriage Certificate

DOC_003
Airline Confirmation

DOC_004
Client Statement

DOC_005
Employment Record

Selecting a document opens the document viewer.

10. Document Viewer
Display:

Document Name
Document ID
Document Type
Source
Date

Document Content

--------------------------------

What does this document establish?

[Notes]

What does this document NOT establish?

[Notes]

[Save Analysis]

The interface should encourage evidence-based analysis.

11. Facts Screen
Route:

/cases/:caseId/work/facts

Display existing case facts and allow the trainee to create their own fact analysis.

Columns:

Fact
Source
Classification
Confidence
Notes

Classification:

Verified
Client Reported
Unverified
Unknown
Conflicting

The trainee should be able to add a fact.

12. Add Fact
Fields:

Fact Statement

Source

Classification

Confidence

Related Person

Related Document

Notes

Buttons:

[Save Fact]
[Cancel]

13. Timeline Screen
Route:

/cases/:caseId/work/timeline

Display events chronologically.

Example:

2019
|
| June 2019
| Client reports entry
|
| June 11, 2019
| Documented airline travel
|
| August 2019
| Employment begins
|
2022
|
| September 17, 2022
| Marriage

Each event should display its source and confidence.

14. Add Timeline Event
Fields:

Event

Date

Date Precision

Source

Confidence

Related Person

Related Document

Notes

Date precision:

Exact
Approximate
Month
Year
Unknown

The application should preserve uncertainty.

15. Issues Screen
Route:

/cases/:caseId/work/issues

Display:

Issue
Status
Priority
Related Facts

Example:

Entry history is not fully established.

Status:
Open

Priority:
Attorney Review

The trainee should be able to create additional issues.

16. Add Issue
Fields:

Issue Title

Description

Related Facts

Related Documents

Status

Priority

Notes

17. Research Screen
Route:

/cases/:caseId/work/research

Display:

Research Question
Reason
Proposition
Source
Citation
Verification
Status

The interface should encourage precise research questions.

18. Add Research Item
Fields:

Research Question

Why is this question important?

Legal Proposition

Source

Citation

Verification Status

Notes

Verification:

Not Verified
Partially Verified
Verified

19. Deadlines Screen
Route:

/cases/:caseId/work/deadlines

Display:

Deadline
Date
Source
Internal Deadline
Status

The application should not invent deadlines.

20. Escalation Screen
Route:

/cases/:caseId/work/escalation

Display an attorney-review template.

Sections:

Issue

Relevant Facts

Evidence

Missing Information

Research Completed

Authority

Question for Attorney

The trainee should be able to save multiple escalations.

21. Communication Screen
Route:

/cases/:caseId/work/communication

Display:

Communication Type

Recipient

Subject

Message

Related Issue

Status

Types:

Document Request
Clarification Request
Follow-Up
Other

22. QC Screen
Route:

/cases/:caseId/work/qc

Display the final checklist.

[ ] All relevant documents reviewed

[ ] Important facts identified

[ ] Sources recorded

[ ] Client-reported information distinguished

[ ] Timeline completed

[ ] Date uncertainty preserved

[ ] Conflicting information identified

[ ] Missing information identified

[ ] Issues identified

[ ] Research questions documented

[ ] Sources verified where appropriate

[ ] Attorney-review items identified

[ ] Communication reviewed

[ ] Deadlines checked

[ ] Unsupported legal conclusions removed

23. AI Supervisor Screen
Route:

/cases/:caseId/work/ai

Layout:

AI SUPERVISOR

Case:
CASE_001

Mode:
Guided


AI Conversation

--------------------------------

AI:
What would you like help with?

Trainee:
I think the entry date was June 11.

AI:
What evidence establishes the actual
entry date?

--------------------------------

[Type your question...]

[Send]

The AI interface should display the current training mode.

24. AI Hint Control
When appropriate, the AI interface can provide:

[Hint]

Selecting it should reveal the next appropriate hint level.

Example:

Hint 1
Look at the sources of the dates.

Hint 2
Compare the airline record with the client statement.

Hint 3
The airline record documents travel, not necessarily the
exact immigration entry event.

The system should record hint usage.

25. Submission Screen
Route:

/cases/:caseId/submit

Before submission, display:

CASE COMPLETION

Documents
✓

Facts
✓

Timeline
✓

Issues
✓

Research
✓

Escalation
✓

Communication
✓

QC
✓

If something is incomplete:

⚠ Timeline contains unresolved events.

⚠ Research item has no citation.

Continue anyway?

[Return to Case]
[Submit Anyway]

26. Submission Confirmation
After submission:

CASE SUBMITTED

CASE_001

Submission 1

Submitted successfully.

Your work will now be evaluated.

[View Submission]
[Return to Dashboard]

27. Evaluation Screen
Route:

/submissions/:submissionId/evaluation

Display:

CASE_001 EVALUATION

Overall Summary

...

Skills

Fact Handling       4/5
Document Review     4/5
Timeline            5/5
Issue Spotting      4/5
Research            3/5
Escalation          4/5
Communication       4/5
Quality Control     4/5

28. Evaluation Detail
Each skill can expand.

Example:

Timeline Construction
5 / 5

Why:

You correctly distinguished the documented travel
date from the client's reported entry date.

[View Feedback]

29. Strengths
Display:

WHAT YOU DID WELL

✓ Correctly separated client statements from documents.

✓ Preserved uncertainty in the timeline.

✓ Identified the missing entry documentation.

30. Areas for Improvement
Display:

AREAS FOR IMPROVEMENT

Research questions could be more specific.

Your escalation could distinguish the known facts
from unanswered questions more clearly.

31. Critical Errors
If none:

CRITICAL ERRORS

None identified.

If present:

Display clearly but professionally.

Example:

CRITICAL ERROR

An unsupported entry date was recorded as established fact.

Review:
Fact Classification
Timeline Construction

32. Remediation Screen
Route:

/remediation

Display assigned exercises.

Example:

REMEDIATION

Fact Classification Exercise

Skill:
Fact Handling

Reason:
Recent case work contained several unsupported
assumptions.

Estimated Time:
10 minutes

[Start]

33. Progress Screen
Route:

/progress

Display:

TRAINING PROGRESS

Cases Completed
4

Cases In Progress
1

Skills

Fact Handling
████████░░ 4.0

Document Review
█████████░ 4.5

Timeline
███████░░░ 3.5

Research
██████░░░░ 3.0

Escalation
████████░░ 4.0

Progress should show trends rather than only one score.

34. Skill Detail
Selecting a skill opens:

Fact Handling

Current Demonstrated Level
4.0

Recent Scores

CASE_001    4
CASE_002    4
CASE_003    4

Strengths

...

Practice Needed

...

35. Curriculum Screen
Route:

/curriculum

Display training modules.

Example:

FOUNDATIONS

1. Legal Support Roles
2. Case Organization
3. Evidence and Sources
4. Fact Classification
5. Timeline Construction
6. Issue Spotting

IMMIGRATION

7. Immigration Case Vocabulary
8. Family-Based Immigration
9. Employment-Based Immigration
10. Adjustment of Status
11. Consular Processing
12. Naturalization

36. Settings
Route:

/settings

Initial options:

Training Mode Preferences
AI Assistance
Interface Preferences
Data
About

Advanced account/security features can be added later.

37. Mobile Responsiveness
The first version should primarily target desktop.

However, the interface should remain usable on:

Laptop

Tablet

Mobile

The case workspace may use a collapsible sidebar on smaller screens.

38. Visual Style
The application should look professional and restrained.

Suggested style:

Background:
Light neutral

Primary:
Dark navy

Secondary:
Slate

Success:
Muted green

Warning:
Amber

Error:
Muted red

Borders:
Light gray

Avoid an overly playful appearance.

The application should feel closer to a professional training/work environment than a video game.

39. Typography
Prioritize readability.

Use:

Clear headings

Comfortable body text

Consistent spacing

Distinct labels

Accessible contrast

The interface should avoid excessive visual decoration.

40. Status Colors
Suggested meanings:

Green:
Completed / Verified

Blue:
In Progress

Amber:
Needs Attention

Red:
Critical / Error

Gray:
Not Started

Color should not be the only way information is communicated.

41. Navigation Principle
The trainee should never need to remember a complicated URL structure.

All major workflow sections should be reachable from the case workspace.

42. Autosave
The eventual application should autosave trainee work where technically appropriate.

The UI should indicate:

Saved
Saving...
Unsaved Changes

43. Unsaved Changes
If the trainee attempts to leave a page with unsaved changes:

You have unsaved changes.

[Save and Leave]
[Leave Without Saving]
[Cancel]

44. Case Progress
Case progress should be calculated from completed workflow sections.

Example:

Overview       ✓
Documents      ✓
Facts          ✓
Timeline       ✓
Issues         ✓
Research       60%
Escalation     ✓
Communication  0%
QC             0%

45. Accessibility
The application should eventually support:

Keyboard navigation

Visible focus states

Screen-reader labels

Sufficient color contrast

Descriptive buttons

Error messages that explain what needs correction

46. Empty States
Every section should have a useful empty state.

Example:

NO RESEARCH ITEMS

You haven't added any research questions yet.

Start by identifying a specific question
that needs legal or procedural verification.

[Add Research Question]

47. Error States
Errors should be understandable.

Avoid:

Error 500

Prefer:

We couldn't save your timeline.

Your existing work has not been deleted.

Try again.

48. Loading States
When the application is loading:

Loading case...
Loading evaluation...
Saving your work...

Avoid blank screens.

49. First Version Priority
The first working application does NOT need every screen.

Minimum viable interface:

Dashboard
Cases
Case Workspace
Documents
Facts
Timeline
Issues
Research
Escalation
QC
Submission
Evaluation
Progress

AI Supervisor can initially be a simple interface.

Advanced analytics can come later.

50. First User Journey
The first complete user journey should be:

Dashboard
   ↓
Cases
   ↓
CASE_001
   ↓
Start Guided Mode
   ↓
Overview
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
QC
   ↓
Submit
   ↓
Evaluation
   ↓
Progress

If this journey works, the foundation of the application works.

51. Product Principle
Every screen should answer one question:

"What does the trainee need to do here?"

Avoid adding features simply because they are technically possible.

The application should remain focused on developing practical immigration paralegal skills.

52. Long-Term Vision
The application may eventually become a complete simulated immigration-law office environment.

Possible future features:

Larger case library

More complex cases

Multiple practice areas

Document upload

Legal research tools

Source verification

Advanced AI supervision

Human instructor review

Skill analytics

Mock attorney assignments

Mock client interviews

Interview simulations

Deadline management

Case-management simulations

Resume/portfolio generation

These are future features.

The initial product should focus on the core training loop.

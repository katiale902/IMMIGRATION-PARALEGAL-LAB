# Immigration Paralegal Lab — Trainee Workflow

## Purpose

This document defines how a trainee moves through a case from beginning to completion.

The workflow is designed to simulate a supervised paralegal environment.

The trainee should gradually learn to perform the workflow independently while recognizing when attorney review or additional verification is required.

---

# 1. Start Dashboard

The trainee enters the application and sees:

- Current training level
- Cases completed
- Cases in progress
- Recent evaluation
- Skills needing improvement
- Recommended next case
- Remediation exercises

Primary action:

`Continue Training`

---

# 2. Case Library

The trainee selects a case.

Each case card displays:

- Case ID
- Title
- Practice area
- Difficulty
- Estimated time
- Status
- Skills practiced

Example:

```text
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
Escalation

[Start Case]
Case Workspace
The main workspace contains:

Overview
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

The trainee can move between sections.

The application should preserve work automatically where possible.

6. Overview
The overview displays:

Case title

Assignment

Training objectives

Case status

Progress

Important instructions

The overview should not reveal hidden evaluation targets.

7. Client
The client section displays relevant client information.

Potential fields:

Name

Date of birth

Country of birth

Citizenship

Location

Immigration history

Family information

The trainee should distinguish between information provided by the client and information supported by documents.

8. People
The trainee can review everyone relevant to the case.

Examples:

Client

Spouse

Parent

Child

Employer

Witness

Each person should have a unique identifier.

9. Documents
The trainee reviews case documents.

For each document, the trainee should be able to record:

Document type

Source

Date

Relevant facts

Reliability

Questions

Notes

The system should encourage the trainee to ask:

"What does this document actually establish?"

and:

"What does this document not establish?"

10. Facts
The trainee records important facts.

Each fact should include:

Statement

Source

Classification

Confidence

Related document

Related person

Notes

Classification options:

Verified
Client Reported
Unverified
Unknown
Conflicting

The system should discourage unsupported assumptions.

11. Timeline
The trainee builds a chronological timeline.

Each event contains:

Date

Date precision

Event

Source

Confidence

Related people

Related documents

Notes

Date precision:

Exact
Approximate
Month
Year
Unknown

The system must preserve uncertainty.

12. Issues
The trainee identifies potential issues.

Each issue contains:

Title

Description

Related facts

Related documents

Status

Priority

Questions

Notes

Statuses:

Open
Investigating
Resolved
Attorney Review

The trainee should not be forced to provide a legal conclusion merely because an issue has been identified.

13. Research
The trainee records research questions.

Each research item contains:

Question

Reason

Related issue

Proposition

Source

Citation

Verification status

Notes

Research status:

Not Started
In Progress
Completed
Needs Verification

14. Research Workflow
The trainee should follow:

Identify Question
      ↓
Define Proposition
      ↓
Find Appropriate Authority
      ↓
Read Authority
      ↓
Record Citation
      ↓
Verify Authority
      ↓
Document Result
      ↓
Identify Remaining Uncertainty

The system should teach the trainee not to treat a search-result snippet or AI response as authoritative legal authority.

15. Deadlines
The trainee records deadlines from case materials.

Each deadline includes:

Description

Date

Source

Internal deadline

Status

Notes

The trainee should record the source of a deadline.

The application should not invent legal deadlines.

16. Attorney Escalation
When the trainee encounters an issue requiring attorney review, they prepare an escalation.

Required sections:

Issue

Relevant Facts

Evidence

Missing Information

Research Completed

Authority

Question for Attorney

The goal is to give the supervising attorney an organized problem rather than an unsupported conclusion.

17. Communication
The trainee may be asked to draft:

Document requests

Clarification requests

Follow-ups

The communication should be:

Professional

Clear

Accurate

Neutral

Appropriate to the assignment

The trainee should avoid making unsupported legal promises or conclusions.

18. Quality Control
Before submitting, the trainee completes QC.

Checklist:

[ ] All relevant documents reviewed

[ ] Important facts identified

[ ] Sources recorded

[ ] Client-reported information distinguished from verified information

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

[ ] No unsupported legal conclusions added

19. Submission
When the trainee selects:

Submit Case

the application performs a pre-submission check.

Potential warnings:

You have not completed the timeline.

You have 2 unresolved issues without notes.

You have not completed the QC checklist.

You have research marked "Completed" without a citation.

Continue anyway?

Warnings should help the trainee catch omissions.

They should not automatically supply the answer.

20. Submission Version
The application creates:

Submission 1

The original submission remains preserved.

If remediation is required:

Submission 1
      ↓
Evaluation
      ↓
Remediation
      ↓
Submission 2

This allows improvement to be measured.

21. Evaluation
After submission, the evaluation engine reviews the trainee's work.

Evaluation categories may include:

Fact Handling

Document Review

Timeline

Issue Spotting

Research Judgment

Source Verification

Attorney Escalation

Communication

Quality Control

Responsible AI Use

Each skill may receive a 0–5 score.

The evaluator should explain the reasoning behind each score.

22. Feedback
Feedback should contain:

What You Did Well
Specific examples.

What Needs Improvement
Specific examples.

Why It Matters
Explain the professional workflow principle.

How to Improve
Provide an actionable recommendation.

Suggested Practice
Assign a targeted exercise when appropriate.

23. Remediation
If the trainee demonstrates a weakness, the system can create a targeted exercise.

Example:

Weakness:

Fact classification.

Remediation:

Review five fictional statements and classify each as:

Verified

Client Reported

Unverified

Unknown

Conflicting

Then explain the reasoning.

24. Skill Progression
Skill levels:

0 — Not Demonstrated
1 — Major Problems
2 — Developing
3 — Functional
4 — Strong
5 — Excellent

Progress should be based on demonstrated performance.

Completing many cases should not automatically mean mastery.

25. Case Recommendation
Future cases may be selected based on:

Skill weaknesses

Repeated errors

Recent performance

Case difficulty

Remediation results

Hint usage

Research performance

QC performance

The recommendation engine should explain why a case was selected.

Example:

Recommended:

CASE_004 — The Complicated Family Timeline

Reason:

Your last two evaluations showed strong document review
but inconsistent timeline construction.

This case provides additional timeline practice.

26. AI Supervisor
The AI Supervisor exists to support the trainee.

It can:

Ask questions

Explain concepts

Help organize information

Provide hints

Review trainee work

Identify possible omissions

Explain feedback

It should not automatically replace:

Legal research

Source verification

Attorney judgment

Professional supervision

27. Progressive Assistance
The AI should generally follow this sequence:

Question
   ↓
Clarifying Question
   ↓
Hint
   ↓
More Specific Hint
   ↓
Explanation

The AI should not immediately reveal the expected answer unless the training mode permits it.

28. AI Context
The AI should receive relevant case context.

Potential context:

Current case

Current section

Relevant documents

Relevant facts

Timeline

Issues

Trainee's current work

Training mode

The AI should avoid receiving hidden evaluation targets when doing so could reveal the answer.

29. AI Uncertainty
The AI should communicate uncertainty appropriately.

Examples:

"This appears to be an issue worth investigating."

"This fact is currently client-reported rather than independently verified."

"The available information does not establish the answer."

"This may require review of current authoritative sources."

"This is an appropriate question to escalate to the supervising attorney."

The AI should not manufacture certainty.

30. Research Freshness
When the application eventually provides legal research assistance:

Current legal authority must be verified.

Training materials should not be assumed to represent current law.

The application should distinguish:

Training Information

from:

Current Legal Authority

31. Completion
A case is complete when:

Case Work
   ↓
QC
   ↓
Submission
   ↓
Evaluation
   ↓
Feedback
   ↓
Remediation if necessary
   ↓
Skill Update

32. Training Loop
The overall system is:

Learn
  ↓
Practice
  ↓
Submit
  ↓
Evaluate
  ↓
Identify Weakness
  ↓
Remediate
  ↓
Practice Again
  ↓
Demonstrate Improvement
  ↓
Increase Difficulty

33. Core Training Principle
The system should gradually move the trainee from:

"What should I do?"

to:

"Here is what I found,
here is my evidence,
here is what remains uncertain,
here is what I researched,
and here is what I recommend escalating for review."

The objective is development of organized professional workflow and judgment boundaries, not dependence on AI.

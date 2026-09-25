# Immigration Paralegal Lab — User Workflow

## Purpose

This document defines the trainee's experience from opening the application through completing a training case and receiving feedback.

The workflow should feel like a professional casework environment rather than a traditional quiz.

---

# 1. Dashboard

The trainee begins on the Dashboard.

The Dashboard displays:

- Current training level
- Cases completed
- Cases in progress
- Recent performance
- Skill profile
- Recommended next exercise
- Outstanding remediation exercises

Example:

## Current Progress

Cases Completed:

7

Current Level:

Intermediate

## Skill Profile

Fact Handling:

Level 4

Document Review:

Level 3

Legal Research:

Level 2

Issue Spotting:

Level 3

Attorney Escalation:

Level 3

---

# 2. Case Selection

The trainee selects:

- Practice area
- Difficulty
- Case
- Training mode

Available modes:

- Guided
- Independent
- Simulation
- Review
- Remediation

---

# 3. Case Introduction

The system presents:

- Case ID
- Case title
- Practice area
- Difficulty
- Estimated time
- Training objectives

The system should NOT reveal hidden evaluation targets.

---

# 4. Case File

The trainee enters the Case File.

The interface should organize information into sections.

Possible sections:

- Client
- Family
- Immigration History
- Employment
- Travel
- Criminal History
- Documents
- Timeline
- Government Notices
- Tasks

The trainee should be able to move between sections without losing work.

---

# 5. Document Review

The trainee can open each document.

Each document should display:

- Document name
- Date
- Source
- Category
- Status
- Notes

The trainee can create notes.

Example:

"Client says employment began March 2021, but employer record says April 2021."

---

# 6. Fact Classification

The trainee can classify information as:

- Verified
- Client-reported
- Unverified
- Unknown
- Conflicting

This classification should be available throughout the case.

---

# 7. Timeline Builder

The trainee can add timeline events.

Fields:

- Date
- Event
- Source
- Confidence
- Notes

The system should allow approximate dates.

Example:

"Approximately June 2021"

should remain approximate.

The system should not automatically convert it into an exact date.

---

# 8. Issue Tracker

The trainee can create potential issues.

Fields:

Issue:

Description:

Related Document:

Related Fact:

Status:

- Open
- Investigating
- Resolved
- Attorney Review

The trainee should be able to attach multiple documents to an issue.

---

# 9. Research Workspace

The trainee can record research.

Fields:

Research Question:

Source:

Citation:

Authority Type:

Proposition:

Verification Status:

Date Checked:

Notes:

---

# 10. Research Status

Possible statuses:

- Not Started
- Searching
- Found
- Needs Verification
- Verified
- Outdated
- Attorney Review

---

# 11. Source Hierarchy

The application should visually distinguish source types.

## Primary Authority

- Statutes
- Regulations
- Court decisions
- Administrative precedent

## Government Sources

- Agency guidance
- Official forms
- Official instructions
- Government manuals

## Secondary Sources

- Treatises
- Legal articles
- Practice guides
- Educational materials

The system should teach the trainee to prioritize authoritative sources.

---

# 12. Deadline Tracker

The trainee can create deadlines.

Fields:

Deadline:

Source:

Date:

Internal Deadline:

Responsible Person:

Status:

The system should encourage an internal deadline before an external deadline.

---

# 13. Attorney Escalation

The trainee can create an escalation.

Template:

## Issue

What requires attention?

## Relevant Facts

What facts matter?

## Evidence

What documents support the facts?

## Missing Information

What remains unknown?

## Research

What has been checked?

## Authority

What sources were reviewed?

## Question

What specifically needs attorney judgment?

---

# 14. Client Communication

The trainee can draft:

- Document requests
- Clarification questions
- Follow-up messages
- Intake questions

The system evaluates:

- Clarity
- Professional tone
- Accuracy
- Specificity
- Appropriate boundaries

---

# 15. Work Autosave

The application should automatically save trainee progress.

The trainee should be able to leave a case and return later.

Case status:

- Not Started
- In Progress
- Ready for Review
- Submitted
- Returned for Revision
- Completed

---

# 16. Submission

Before submitting, the system should display a Quality Control Checklist.

Example:

### QC Checklist

- [ ] Names verified
- [ ] Dates verified
- [ ] Timeline reviewed
- [ ] Documents reviewed
- [ ] Missing evidence identified
- [ ] Conflicts identified
- [ ] Research questions documented
- [ ] Sources verified
- [ ] Attorney issues identified
- [ ] Deadline checked
- [ ] Client communication reviewed

The trainee confirms the review.

---

# 17. AI Review

After submission, the AI evaluates the work.

The review should contain:

## Summary

Brief assessment.

## Strengths

Specific strengths.

## Missed Issues

Specific issues that were not identified.

## Fact Handling

Assessment.

## Document Review

Assessment.

## Research

Assessment.

## Issue Spotting

Assessment.

## Attorney Escalation

Assessment.

## Quality Control

Assessment.

---

# 18. Evidence-Based Feedback

Feedback should refer directly to the trainee's work.

Example:

"Your timeline correctly identified the employer's April start date, but you did not flag the client's March start-date statement as a discrepancy."

Avoid vague feedback.

---

# 19. Hint History

The system records:

- Number of hints
- Hint level
- Point in case where hint was used

Hints should help learning but should not be treated the same as independent issue spotting.

---

# 20. Revision

After receiving feedback, the trainee may revise their work.

The system should compare:

Original submission

versus

Revised submission.

The system should identify whether the trainee corrected the problem.

---

# 21. Remediation

If a skill needs improvement, the system may assign a remediation exercise.

Example:

Skill:

Document conflict detection

Exercise:

"Review a five-document employment file and identify every conflicting date."

---

# 22. Skill Profile Update

After evaluation, update the trainee's skill profile.

Example:

Before:

Issue Spotting — Level 3

After:

Issue Spotting — Level 4

The application should retain the evidence supporting the change.

---

# 23. Case Completion

When the case is completed, display:

- Case completed
- Skills practiced
- Strengths
- Issues identified
- Remediation, if needed
- Recommended next case

---

# 24. Recommended Next Case

The recommendation engine should consider:

- Previous performance
- Skill weaknesses
- Case difficulty
- Number of hints used
- Repeated errors
- Recent improvement

The system should not simply recommend the next case chronologically.

---

# 25. Progress Dashboard

The Dashboard should eventually show trends.

Example:

## Fact Handling

Level 2 → Level 3 → Level 4

## Research

Level 1 → Level 2 → Level 2

## Issue Spotting

Level 2 → Level 3 → Level 4

This allows the trainee to see development over time.

---

# 26. Training History

Maintain:

- Cases completed
- Dates
- Scores by skill
- Feedback
- Remediation
- Revisions
- Hints
- Research exercises

---

# 27. Portfolio Mode

The application may eventually provide a training portfolio.

Possible contents:

- Skills practiced
- Cases completed
- Research exercises
- Document-review exercises
- Writing exercises
- Timeline exercises
- Quality-control exercises

The portfolio should clearly identify the work as simulated training.

---

# 28. Privacy

The application should be designed around fictional training cases.

The trainee should not enter real client confidential information into the training environment.

If the application eventually supports real professional workflows, privacy and security requirements must be separately designed and reviewed.

---

# 29. Core User Journey

The complete workflow is:

Dashboard

↓

Select Case

↓

Review Case File

↓

Review Documents

↓

Organize Facts

↓

Build Timeline

↓

Identify Issues

↓

Research

↓

Document Sources

↓

Prepare Escalation

↓

Prepare Client Communication

↓

Quality Control

↓

Submit

↓

AI Review

↓

Revise

↓

Skill Profile Update

↓

Remediation or Next Case

---

# 30. Design Principle

The application should feel like:

"Here is a case. Figure out what needs to happen."

It should NOT feel like:

"Here is a multiple-choice quiz. Pick the answer."

The trainee should develop professional workflow habits through repeated realistic simulations.

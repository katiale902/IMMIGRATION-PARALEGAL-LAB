# Immigration Paralegal Lab — Data Model

## Purpose

This document defines the information the application needs to store.

The data model should support:

- Training cases
- Documents
- Facts
- Timelines
- Issues
- Research
- Deadlines
- Attorney escalations
- Client communications
- Submissions
- Evaluations
- Skill development
- Remediation

The model should be designed so that the application can grow without requiring a complete redesign.

---

# 1. Trainee

Represents the person using the application.

Fields:

- trainee_id
- name
- email
- created_at
- updated_at

The application should avoid collecting unnecessary personal information.

---

# 2. Case

Represents a fictional training case.

Fields:

- case_id
- title
- practice_area
- difficulty
- estimated_time
- description
- objectives
- status
- created_at
- updated_at

Example:

case_id:

CASE_009

title:

The Employment Record Mismatch

practice_area:

Employment-Based Immigration

difficulty:

Advanced

---

# 3. Client

Represents the fictional client associated with a case.

Fields:

- client_id
- case_id
- name
- date_of_birth
- country_of_birth
- citizenship
- current_location

Only fictional training information should be used.

---

# 4. Person

A case may contain multiple people.

Examples:

- Client
- Spouse
- Beneficiary
- Child
- Employer contact
- Other relevant person

Fields:

- person_id
- case_id
- role
- name
- date_of_birth
- relationship
- notes

---

# 5. Document

Represents a document in the fictional case file.

Fields:

- document_id
- case_id
- name
- category
- document_date
- source
- description
- status
- notes

Possible categories:

- Identity
- Immigration
- Employment
- Financial
- Criminal
- Civil
- Relationship
- Government Notice
- Correspondence
- Other

Possible statuses:

- Received
- Missing
- Incomplete
- Unverified
- Conflicting
- Verified
- Attorney Review

---

# 6. Fact

Represents a factual statement or piece of information.

Fields:

- fact_id
- case_id
- description
- source
- source_document_id
- classification
- confidence
- related_person_id
- notes

Classifications:

- Verified
- Client Reported
- Unverified
- Unknown
- Conflicting

Confidence:

- High
- Medium
- Low

---

# 7. Timeline Event

Represents an event in the case.

Fields:

- event_id
- case_id
- date
- date_precision
- event_type
- description
- source
- source_document_id
- confidence
- notes

Date precision may be:

- Exact
- Approximate
- Month Only
- Year Only
- Unknown

The system must preserve uncertainty.

Example:

"Approximately June 2021"

must not automatically become:

"June 1, 2021."

---

# 8. Issue

Represents a potential issue identified by the trainee.

Fields:

- issue_id
- case_id
- title
- description
- severity
- status
- related_fact_ids
- related_document_ids
- notes

Severity:

- Minor
- Moderate
- Significant
- Critical

Status:

- Open
- Investigating
- Resolved
- Attorney Review

The severity should not automatically represent a legal conclusion.

---

# 9. Research Question

Represents a question requiring legal or procedural research.

Fields:

- research_question_id
- case_id
- question
- status
- created_by
- notes

Status:

- Not Started
- Searching
- Found
- Needs Verification
- Verified
- Attorney Review

---

# 10. Research Source

Represents a source used during research.

Fields:

- source_id
- research_question_id
- title
- citation
- source_type
- jurisdiction
- date_checked
- verification_status
- notes

Source types:

- Statute
- Regulation
- Court Decision
- Administrative Decision
- Agency Guidance
- Government Form
- Government Instructions
- Secondary Source
- Other

Verification status:

- Unverified
- Verified
- Outdated
- Conflicting

---

# 11. Legal Proposition

Represents a legal statement supported by research.

Fields:

- proposition_id
- research_question_id
- proposition
- source_id
- verified
- notes

The application should distinguish:

"AI-generated proposition"

from

"Verified proposition."

---

# 12. Deadline

Represents a case deadline.

Fields:

- deadline_id
- case_id
- title
- deadline_date
- source
- source_document_id
- internal_deadline
- responsible_person
- status
- notes

Status:

- Open
- Completed
- Overdue
- Cancelled

---

# 13. Attorney Escalation

Represents an issue prepared for attorney review.

Fields:

- escalation_id
- case_id
- issue
- relevant_facts
- evidence
- missing_information
- research_completed
- authority
- question_for_attorney
- status
- created_at

Status:

- Draft
- Ready for Review
- Reviewed
- Needs More Information

---

# 14. Client Communication

Represents a simulated communication with a fictional client.

Fields:

- communication_id
- case_id
- type
- subject
- content
- status
- created_at
- updated_at

Types:

- Document Request
- Clarification Request
- Follow-Up
- General Communication

Status:

- Draft
- Ready for Review
- Completed

---

# 15. Task

Represents work the trainee needs to complete.

Fields:

- task_id
- case_id
- title
- description
- task_type
- required
- completed
- submitted_at

Task types:

- Intake
- Document Review
- Timeline
- Research
- Issue Spotting
- Escalation
- Client Communication
- Quality Control

---

# 16. Submission

Represents the trainee's submitted case work.

Fields:

- submission_id
- case_id
- trainee_id
- submitted_at
- status
- version
- content

Status:

- Draft
- Submitted
- Under Review
- Reviewed
- Revision Requested
- Completed

---

# 17. Evaluation

Represents AI or instructor evaluation.

Fields:

- evaluation_id
- submission_id
- evaluator_type
- created_at
- summary
- strengths
- missed_issues
- recommendations

Evaluator types:

- AI
- Human

---

# 18. Skill

Represents a skill being trained.

Example skills:

- Fact Handling
- Document Review
- Timeline Construction
- Issue Spotting
- Legal Research
- Source Verification
- Writing
- Client Communication
- Attorney Escalation
- Quality Control
- Responsible AI Use

Fields:

- skill_id
- name
- description
- category

---

# 19. Skill Assessment

Represents performance on an individual skill.

Fields:

- assessment_id
- evaluation_id
- skill_id
- level
- evidence
- recommendation

Levels:

0 — Missing

1 — Major Problems

2 — Developing

3 — Functional

4 — Strong

5 — Excellent

---

# 20. Remediation Exercise

Represents additional practice assigned after evaluation.

Fields:

- remediation_id
- trainee_id
- skill_id
- source_case_id
- exercise
- reason
- status
- result

Status:

- Assigned
- In Progress
- Submitted
- Completed

---

# 21. Hint

Represents assistance requested during a case.

Fields:

- hint_id
- case_id
- trainee_id
- task_id
- hint_level
- timestamp

Hint levels:

1

2

3

The system should record hint usage for learning analytics.

---

# 22. Case Progress

Tracks where the trainee is in a case.

Fields:

- progress_id
- trainee_id
- case_id
- current_stage
- percentage_complete
- last_activity
- status

Stages:

- Introduction
- Case File
- Documents
- Facts
- Timeline
- Issues
- Research
- Escalation
- Client Communication
- Quality Control
- Submission
- Review
- Complete

---

# 23. Training History

Represents the trainee's overall progress.

Fields:

- history_id
- trainee_id
- case_id
- skill_id
- previous_level
- new_level
- date
- evidence

---

# 24. Relationships

Basic relationships:

Trainee

↓

Cases

↓

Documents

Facts

Timeline Events

Issues

Research Questions

Deadlines

Tasks

↓

Submission

↓

Evaluation

↓

Skill Assessments

↓

Remediation

---

# 25. Example Case Relationship

CASE_009

contains:

Client

↓

Priya Nair

Documents

↓

Employment Offer

Payroll Record

Promotion Letter

Job Description

Resume

Education Record

Facts

↓

Employment Start Date

Job Title

Education

Prior Employment

Issues

↓

Conflicting Employment Dates

Conflicting Job Titles

Research Questions

↓

Employment-Based Requirements

Evidence Requirements

Attorney Escalation

↓

Employment Timeline Conflict

---

# 26. Data Integrity Rules

The system should:

- Never silently overwrite facts.
- Preserve previous submissions.
- Preserve evaluation history.
- Preserve changes to important case information.
- Track document relationships.
- Track research sources.
- Preserve approximate dates.
- Preserve uncertainty.
- Distinguish facts from conclusions.

---

# 27. Versioning

Case content should be versioned.

If CASE_009 is modified:

CASE_009 Version 1

should remain recoverable.

New content becomes:

CASE_009 Version 2

The same principle should apply to:

- Submissions
- Evaluations
- Research records
- Remediation exercises

---

# 28. Fictional Data Protection

The training system should be designed around fictional information.

The database should not require real client information.

The application should warn users against entering confidential real-world client information into the training environment.

---

# 29. Future Expansion

The data model should eventually support:

- Additional practice areas
- More case types
- Multiple trainees
- Instructor accounts
- Instructor evaluations
- Team training
- Case authoring
- Custom exercises
- Research libraries
- Analytics
- Portfolio generation

---

# 30. Design Principle

The data model should support the training philosophy:

Facts are separate from conclusions.

Documents are separate from facts.

Research is separate from answers.

Issues are separate from legal conclusions.

Attorney judgment remains separate from trainee workflow.

The system should make those distinctions visible.

# Immigration Paralegal Lab — Database Schema

## Purpose

This document defines the information the application needs to store.

The initial application is designed for one private trainee, but the schema should allow future expansion to multiple users.

---

# 1. USER

Stores information about the trainee.

## Fields

- id
- name
- email
- created_at
- updated_at
- current_training_level
- overall_progress

## Relationships

A user can have:

- Many skill records
- Many assignment attempts
- Many case enrollments
- Many research records
- Many documents
- Many portfolio items

---

# 2. SKILL

Defines an individual competency.

## Fields

- id
- category
- name
- description
- target_level
- created_at

## Example

Category:

Legal Research

Name:

Citation Verification

Target Level:

4

---

# 3. USER_SKILL

Tracks the trainee's demonstrated competency.

## Fields

- id
- user_id
- skill_id
- current_level
- average_score
- attempts
- successful_attempts
- last_practiced_at
- strengths
- weaknesses
- recommended_practice
- updated_at

## Purpose

This table allows the application to determine what the trainee should practice next.

---

# 4. CURRICULUM_MODULE

Represents a training module.

## Fields

- id
- title
- description
- difficulty_level
- sequence
- estimated_time
- active

## Example

Title:

Immigration Legal Research

Difficulty:

2

Sequence:

3

---

# 5. LESSON

Represents an individual lesson inside a module.

## Fields

- id
- module_id
- title
- content
- sequence
- estimated_time
- difficulty_level

---

# 6. CASE

Represents a fictional immigration case.

## Fields

- id
- case_number
- title
- description
- case_type
- difficulty_level
- status
- created_at
- updated_at

## Example

Case Number:

CASE-001

Title:

Family-Based Adjustment

Case Type:

Family Immigration

Difficulty:

1

Status:

Active

---

# 7. CASE_ENROLLMENT

Connects a user to a case.

## Fields

- id
- user_id
- case_id
- started_at
- completed_at
- status
- progress

## Status Values

Possible values:

- Not Started
- Active
- Submitted
- Completed
- Requires Review

---

# 8. CLIENT

Represents a fictional client.

## Fields

- id
- case_id
- name
- date_of_birth
- country_of_birth
- citizenship
- residence
- notes

## Privacy Rule

Client records should contain fictional information in training cases.

Real client information should not be entered into the training system unless appropriate security and authorization exist.

---

# 9. CASE_FACT

Stores individual facts associated with a case.

## Fields

- id
- case_id
- category
- fact
- source
- verified
- importance
- created_at

## Categories

Examples:

- Identity
- Immigration
- Family
- Employment
- Criminal
- Travel
- Education
- Financial
- Procedural

---

# 10. CASE_DOCUMENT

Represents a document associated with a fictional case.

## Fields

- id
- case_id
- document_name
- document_type
- description
- fictional
- available_to_trainee
- source
- uploaded_at

## Examples

- Passport
- Visa
- I-94
- Marriage Certificate
- Birth Certificate
- Employment Record
- Agency Notice
- Court Document
- Financial Record

---

# 11. TIMELINE_EVENT

Represents an event in the client's history.

## Fields

- id
- case_id
- date
- approximate_date
- event_type
- description
- verified
- source_document_id

## Example

Date:

2024-09-08

Event:

Marriage

Verified:

False

---

# 12. ASSIGNMENT

Represents an assignment given to the trainee.

## Fields

- id
- case_id
- module_id
- title
- instructions
- assignment_type
- difficulty_level
- estimated_time
- passing_score
- active

## Assignment Types

- Research
- Intake
- Document Review
- Timeline
- Case Summary
- Legal Memorandum
- Evidence Index
- Quality Control
- Interview
- Issue Spotting

---

# 13. ASSIGNMENT_SKILL

Connects an assignment to the skills it evaluates.

## Fields

- id
- assignment_id
- skill_id
- weight

## Example

Assignment:

Immigration Research Exercise

Skills:

Legal Research — 40%

Issue Spotting — 30%

Citation Verification — 20%

Written Communication — 10%

---

# 14. ASSIGNMENT_ATTEMPT

Stores a trainee's attempt at an assignment.

## Fields

- id
- assignment_id
- user_id
- started_at
- submitted_at
- status
- response
- time_spent
- score
- feedback

## Status Values

- In Progress
- Submitted
- Graded
- Revision Required
- Passed

---

# 15. EVALUATION

Stores detailed AI evaluation information.

## Fields

- id
- assignment_attempt_id
- evaluator_role
- overall_score
- strengths
- errors
- missing_issues
- research_problems
- escalation_problems
- recommendations
- created_at

---

# 16. SKILL_SCORE

Stores individual competency scores from an assignment.

## Fields

- id
- evaluation_id
- skill_id
- score
- maximum_score
- feedback

## Example

Skill:

Issue Spotting

Score:

4

Maximum:

5

Feedback:

"Identified the employment issue and criminal-history question but did not identify the need to verify the client's prior admission record."

---

# 17. RESEARCH_ENTRY

Stores a trainee's legal research.

## Fields

- id
- user_id
- case_id
- assignment_id
- research_question
- search_terms
- authority_type
- citation
- title
- source_url
- proposition
- verification_status
- notes
- created_at
- updated_at

---

# 18. RESEARCH_SOURCE

Represents a legal authority used by the system or trainee.

## Fields

- id
- title
- citation
- authority_type
- jurisdiction
- court_or_agency
- publication_date
- effective_date
- source_url
- official_source
- current_status
- notes

## Authority Types

- Statute
- Regulation
- Court Decision
- Administrative Decision
- Agency Guidance
- Secondary Source

---

# 19. RESEARCH_VERIFICATION

Records whether the trainee verified a source.

## Fields

- id
- research_entry_id
- verified
- verification_method
- verified_at
- notes

---

# 20. AI_CONVERSATION

Stores interactions with AI training roles.

## Fields

- id
- user_id
- case_id
- assignment_id
- ai_role
- session_started_at
- session_ended_at
- transcript
- summary

---

# 21. AI_ROLE

Defines an AI training role.

## Fields

- id
- name
- description
- system_instructions
- active

## Examples

- Supervising Attorney
- Senior Paralegal
- Research Coach
- Client
- Opposing Counsel
- Quality Control
- Grader

---

# 22. RECOMMENDATION

Stores recommended training activities.

## Fields

- id
- user_id
- skill_id
- assignment_id
- reason
- priority
- created_at
- completed_at

## Example

Skill:

Legal Writing

Recommendation:

"Complete Case Summary Exercise #3."

Reason:

"Recent assignments show repeated problems distinguishing facts from legal conclusions."

---

# 23. PORTFOLIO_ITEM

Stores simulated work selected for the trainee's private portfolio.

## Fields

- id
- user_id
- assignment_attempt_id
- title
- description
- document
- created_at

## Important

Portfolio items must be clearly labeled as simulated training work.

They must never be represented as actual client work.

---

# 24. AUDIT_LOG

Tracks important system actions.

## Fields

- id
- user_id
- action
- entity_type
- entity_id
- timestamp
- metadata

## Example Actions

- Assignment Submitted
- Assignment Graded
- Case Started
- Case Completed
- Skill Updated
- Research Added
- Document Added

---

# 25. DATABASE RELATIONSHIPS

Basic relationship structure:

USER
 |
 +---- USER_SKILL ---- SKILL
 |
 +---- CASE_ENROLLMENT ---- CASE
 |                              |
 |                              +---- CLIENT
 |                              |
 |                              +---- CASE_FACT
 |                              |
 |                              +---- CASE_DOCUMENT
 |                              |
 |                              +---- TIMELINE_EVENT
 |                              |
 |                              +---- ASSIGNMENT
 |                                       |
 |                                       +---- ASSIGNMENT_SKILL
 |                                       |
 |                                       +---- ASSIGNMENT_ATTEMPT
 |                                                |
 |                                                +---- EVALUATION
 |                                                         |
 |                                                         +---- SKILL_SCORE
 |
 +---- RESEARCH_ENTRY
 |
 +---- AI_CONVERSATION
 |
 +---- RECOMMENDATION
 |
 +---- PORTFOLIO_ITEM

---

# 26. DATA PRINCIPLES

## Principle 1 — Separate Facts From Conclusions

The database should distinguish:

- Facts
- Research
- Analysis
- AI feedback
- Trainee conclusions
- Attorney-review questions

---

## Principle 2 — Preserve History

Important changes should not overwrite prior work.

The system should retain:

- Previous assignment attempts
- Previous scores
- Previous feedback
- Research history
- Skill progression

---

## Principle 3 — Fictional Cases by Default

The application should be designed around fictional training cases.

---

## Principle 4 — Source Verification

Legal research records should support verification against authoritative sources.

---

## Principle 5 — AI Is Not the Source of Law

AI-generated content should not automatically become a legal authority.

The application should distinguish:

AI-generated explanation

from

Verified legal authority.

---

# 27. VERSION 1 DATABASE

The first version does not need every table above.

Minimum required tables:

- USER
- SKILL
- USER_SKILL
- CURRICULUM_MODULE
- CASE
- CLIENT
- CASE_FACT
- ASSIGNMENT
- ASSIGNMENT_ATTEMPT
- EVALUATION
- SKILL_SCORE
- AI_ROLE

Additional tables can be added later.

---

# 28. FUTURE DATABASE FEATURES

Potential future additions:

- Document embeddings
- Semantic search
- Legal research indexing
- Source version history
- Deadline tracking
- Calendar events
- Voice transcripts
- Interview recordings
- Advanced analytics
- Multi-user organizations
- Attorney supervisor accounts
- Training cohorts

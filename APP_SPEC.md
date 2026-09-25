# Immigration Paralegal Lab — Application Specification

## 1. Purpose

Immigration Paralegal Lab is a private training application designed to help a trainee develop practical immigration-paralegal skills through fictional case simulations.

The system is educational.

It is not a law firm.

It is not a substitute for attorney supervision.

It must not present the trainee as a licensed attorney or authorized legal representative.

---

# 2. Primary User

The initial version is intended for one private user.

The application should assume:

- One user
- Private access
- Local development initially
- No public client access
- No real client data during training

Future multi-user functionality is optional.

---

# 3. Primary Training Areas

The application should support:

- Immigration case simulations
- Client intake
- Timeline construction
- Document review
- Evidence organization
- Legal research exercises
- Issue spotting
- Attorney escalation
- Case summaries
- RFE simulations
- Quality control
- Skill tracking
- Progress tracking

---

# 4. Initial Practice Areas

The initial curriculum should focus on U.S. immigration law.

Initial categories:

- Family-based immigration
- Adjustment of status
- Consular processing
- Naturalization
- Employment immigration
- Requests for Evidence
- Immigration history
- Evidence organization
- Legal research

Additional categories can be added later.

---

# 5. Main Dashboard

The dashboard should show:

## Current Training Progress

- Cases completed
- Cases in progress
- Skills practiced
- Skills needing improvement
- Recent activity

## Quick Actions

- Start New Case
- Continue Case
- Research Practice
- Review Skills
- View Curriculum

---

# 6. Case Library

The application should load cases from the repository.

Example:

CASE 001

Family-Based Adjustment

CASE 002

Consular Processing

CASE 003

Naturalization

CASE 004

RFE Review

CASE 005

Employment Immigration

---

# 7. Case Detail Page

Each case should contain:

- Case title
- Case number
- Difficulty
- Practice area
- Description
- Learning objectives
- Status
- Start button
- Continue button
- Reset button

---

# 8. Case Workspace

The case workspace is the primary training interface.

Suggested layout:

LEFT SIDE

Case navigation

CENTER

Current task

RIGHT SIDE

Case facts / documents / notes

---

# 9. Case Navigation

Possible sections:

- Overview
- Client
- Facts
- Timeline
- Documents
- Research
- Issues
- Tasks
- Attorney Questions
- Work Product
- Quality Control
- Evaluation

---

# 10. Client Facts

The system should display fictional client information.

Information may include:

- Name
- Date of birth
- Citizenship
- Residence
- Family
- Immigration history
- Employment
- Education
- Travel

The trainee should be able to reference facts while completing assignments.

---

# 11. Fact Classification

The trainee should be able to classify information as:

- Verified
- Client-reported
- Unverified
- Unknown
- Conflicting

This should become structured training data.

---

# 12. Timeline Builder

The application should provide an interactive timeline.

Each event may contain:

- Date
- Approximate date indicator
- Event
- Category
- Source
- Verification status
- Notes

Categories:

- Immigration
- Travel
- Residence
- Employment
- Education
- Family
- Legal
- Other

---

# 13. Timeline Validation

The system should identify obvious inconsistencies.

Example:

Event A:

Employment begins January 2022.

Event B:

Client claims they were outside the United States continuously from December 2021 through March 2022.

The system should flag:

"Potential timeline inconsistency."

It should not automatically determine which fact is correct.

---

# 14. Document Room

Each fictional case should contain a document area.

Documents may include:

- Passport
- Immigration records
- Civil documents
- Marriage certificate
- Birth certificate
- Employment documents
- Tax documents
- Government notices
- Fictional correspondence

---

# 15. Document Metadata

Each document should have:

- Name
- Type
- Date
- Source
- Status
- Related issue
- Notes

Statuses:

- Requested
- Received
- Incomplete
- Unreadable
- Needs translation
- Needs certification
- Verified
- Attorney review

---

# 16. Document Gap Detection

The system should compare:

CASE REQUIREMENTS

against

DOCUMENTS AVAILABLE.

It should identify potential gaps.

Example:

Requirement:

Marriage evidence

Available:

Marriage certificate

Potential gap:

Additional relationship evidence may need review.

The system should not automatically determine that additional evidence is legally required unless the underlying case instructions establish that requirement.

---

# 17. Research Workspace

The research workspace should allow the trainee to enter:

- Research question
- Search terms
- Sources
- Citations
- Notes
- Proposition
- Verification status

---

# 18. Research Source Types

Selectable categories:

- Statute
- Regulation
- Court decision
- Administrative decision
- USCIS guidance
- Department of State
- Department of Labor
- EOIR
- Form instructions
- Secondary source
- Other

---

# 19. Citation Verification

Each citation should have a verification state:

- Unverified
- Partially verified
- Verified
- Outdated
- Conflicting
- Attorney review

The system should make it difficult to accidentally mark a citation verified without recording a source.

---

# 20. AI Research Assistant

The AI assistant may help with:

- Research-question generation
- Search-term generation
- Issue spotting
- Plain-language explanations
- Organization
- Summarization
- Drafting
- Identifying potential missing information

The AI should not automatically be treated as legal authority.

---

# 21. AI Verification Guardrail

When the AI provides a legal citation, the application should display a reminder:

"Verify this authority against the underlying source before relying on it."

The application should distinguish:

AI-generated information

from

Verified authority.

---

# 22. Attorney Escalation Tool

The trainee should be able to create an escalation item.

Fields:

- Issue
- Relevant facts
- Research completed
- Source
- Question for attorney
- Urgency
- Deadline
- Status

Statuses:

- Draft
- Ready for review
- Reviewed
- Resolved

---

# 23. Work Product

The trainee should be able to create:

- Case summary
- Research memo
- Timeline
- Evidence index
- Document request
- Attorney questions
- RFE response plan
- Case-management checklist

---

# 24. AI Drafting Assistance

AI may assist with organization and drafting.

The system should preserve:

- Original trainee work
- AI-assisted draft
- Final trainee version

This allows comparison between:

AI output

and

human-edited output.

---

# 25. Quality Control

Each case should have a QC checklist.

Example:

- Names checked
- Dates checked
- Immigration numbers checked
- Timeline checked
- Documents checked
- Research verified
- Deadlines checked
- Forms checked
- Attorney questions identified
- Unsupported conclusions removed

---

# 26. Evaluation Engine

After a trainee submits work, the system should evaluate:

- Accuracy
- Completeness
- Organization
- Issue spotting
- Research quality
- Source verification
- Writing
- Escalation
- Quality control

---

# 27. Evaluation Output

Do not produce a single overall legal competence score.

Instead produce:

## Strengths

Examples:

- Strong timeline construction
- Good document organization

## Improvement Areas

Examples:

- Citation verification
- Issue spotting

## Missed Issues

Specific factual or procedural issues that the trainee failed to identify.

## Suggested Practice

Recommended exercises.

---

# 28. Evidence-Based Evaluation

Each evaluation should explain why an answer was considered strong or weak.

Example:

Skill:

Timeline Construction

Finding:

The trainee correctly identified the six-month international trip and preserved the dates as approximate.

Evidence:

The trainee's submitted timeline marked the dates as unverified.

---

# 29. Error Log

The system should maintain a private error log.

Fields:

- Date
- Case
- Skill
- Error
- Severity
- Correction
- Remediation exercise
- Resolved

---

# 30. Remediation Engine

If the trainee repeatedly struggles with a skill, the system should recommend targeted practice.

Example:

Repeated issue:

Failure to verify citations.

Recommendation:

Complete three research exercises focused exclusively on primary-source verification.

---

# 31. Skill Dashboard

The dashboard should display individual skill areas.

Example:

Legal Research
████░

Timeline Construction
█████

Document Management
████░

Issue Spotting
███░░

Deadline Management
██░░░

---

# 32. No Misleading Certification

The system must never display:

"Licensed Paralegal"

"Certified Immigration Specialist"

"Attorney"

or similar professional credentials unless the user has actually earned and documented the credential.

Training completion is not professional licensure.

---

# 33. Portfolio

The application should allow the trainee to mark fictional work products as portfolio-ready.

Portfolio entries should contain:

- Case number
- Practice area
- Skills demonstrated
- Work products
- Completion date
- Lessons learned

All portfolio material must be clearly identified as simulated work.

---

# 34. Resume Builder

Future functionality may generate truthful resume language based on completed training.

Example:

"Completed structured immigration case simulations involving legal research, document review, timeline construction, evidence organization, case summaries, and attorney-facing issue spotting."

The system must not represent fictional simulations as employment experience.

---

# 35. Privacy

Initial version:

- Local/private use
- No public client access
- Fictional training data

Future versions should consider:

- Authentication
- Encryption
- Database security
- Access control
- Audit logging
- Secure file storage

Real client information should not be added until appropriate security and professional requirements have been addressed.

---

# 36. Technology Architecture

Initial planned stack:

Frontend:

Next.js

Language:

TypeScript

Styling:

Tailwind CSS

Repository:

GitHub

AI:

API-based language model

Future database:

PostgreSQL or another appropriate relational database

Future authentication:

Appropriate secure authentication provider

---

# 37. Initial Development Strategy

Build in stages.

## Phase 1

Static curriculum

Cases stored in Markdown

Basic case viewer

## Phase 2

Interactive case workspace

Timeline builder

Document checklist

Research log

## Phase 3

AI assistant

Issue spotting

Drafting assistance

## Phase 4

Evaluation engine

Skill tracking

Error tracking

Remediation

## Phase 5

Database

Authentication

Persistent user progress

## Phase 6

Advanced simulations

Government notices

Complex evidence

Multiple interacting issues

---

# 38. Minimum Viable Product

The first working version only needs:

1. Dashboard
2. Case library
3. Case viewer
4. Case assignments
5. Notes
6. Timeline builder
7. Research log
8. Attorney questions
9. Basic progress tracking

Do not build every feature at once.

---

# 39. Future Advanced Features

Possible future features:

- AI-generated fictional case variations
- Adaptive difficulty
- Document discrepancy detection
- Research citation verification workflow
- Deadline simulator
- RFE simulator
- Interview simulator
- Client communication simulator
- Attorney review simulator
- Case-management dashboard
- Analytics
- Searchable knowledge base

---

# 40. System Design Principle

The application should simulate professional workflow rather than simply answering legal questions.

The user should have to:

READ

→ ANALYZE

→ RESEARCH

→ DOCUMENT

→ ORGANIZE

→ ESCALATE

→ REVIEW

→ CORRECT

→ COMPLETE

---

# 41. Safety Principle

The system should encourage:

- Verification
- Attorney supervision
- Accurate documentation
- Appropriate uncertainty
- Confidentiality
- Responsible AI use

It should discourage:

- Guessing
- Fabricating authority
- Inventing facts
- Unauthorized legal advice
- Misrepresenting training as employment
- Treating AI output as authoritative

---

# 42. Success Definition

The application succeeds if the trainee becomes better at:

- Understanding immigration case structure
- Finding relevant information
- Organizing facts
- Identifying missing evidence
- Conducting legal research
- Verifying sources
- Preparing attorney-facing work
- Recognizing uncertainty
- Escalating appropriately
- Managing case workflow
- Performing quality control

The objective is professional readiness for supervised legal support work, not independent legal practice.

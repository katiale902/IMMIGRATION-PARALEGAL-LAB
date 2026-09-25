# Immigration Paralegal Lab — Case Schema

## Purpose

This document defines the standard structure for every fictional immigration training case.

Every case should follow the same basic structure so the application can load cases consistently.

---

# 1. Case Identification

Every case requires:

- Case ID
- Title
- Practice Area
- Difficulty
- Estimated Time
- Status

Example:

```text
Case ID: CASE_001
Title: The Missing Entry Record
Practice Area: Family-Based Immigration
Difficulty: Beginner
Estimated Time: 45 minutes
Status: Not Started
2. Practice Areas
Initial practice areas:

Family-Based Immigration

Employment-Based Immigration

Humanitarian Immigration

Naturalization

Removal Proceedings

Consular Processing

Adjustment of Status

Evidence and Document Review

Additional practice areas can be added later.

3. Difficulty Levels
Cases use four difficulty levels:

Beginner
Focus:

Basic fact extraction

Document organization

Timeline construction

Basic issue identification

Intermediate
Focus:

Conflicting information

Missing evidence

Multiple issues

Research questions

Attorney escalation

Advanced
Focus:

Complex timelines

Multiple legal issues

Conflicting evidence

Difficult research

Prior immigration history

Strategic escalation

Expert
Focus:

Highly complex fact patterns

Multiple interacting issues

Significant uncertainty

Extensive research

Prior proceedings

Complex evidence evaluation

Difficulty should reflect the reasoning required, not merely the length of the case.

4. Case Metadata
Every case begins with metadata.

Example:

case_id: CASE_001
title: The Missing Entry Record
practice_area: Family-Based Immigration
difficulty: Beginner
estimated_minutes: 45
version: 1

5. Case Summary
Every case contains a short summary.

Example:

The trainee is assisting with a fictional family-based immigration matter.

The client has provided several documents concerning identity,
marriage, immigration history, and prior travel.

The trainee must organize the information, identify inconsistencies,
and prepare questions for attorney review.

The summary should not reveal every hidden issue.

6. Training Objectives
Each case should identify what skills it is designed to practice.

Example:

Objectives:

1. Extract relevant facts.
2. Classify information by source and confidence.
3. Build a chronological timeline.
4. Identify missing information.
5. Identify potential issues requiring attorney review.
6. Prepare an organized escalation.

7. Client Profile
Each fictional client may contain:

Full name

Date of birth

Country of birth

Citizenship

Current location

Immigration status

Family relationships

Employment

Education

Relevant background

Only information necessary for the case should be included.

8. People
A case may contain multiple people.

Examples:

Client

Spouse

Parent

Child

Employer

Witness

Attorney

Government official

Each person should have a unique identifier.

Example:

PERSON_001 — Client
PERSON_002 — Spouse
PERSON_003 — Employer

9. Documents
Every document should have a unique ID.

Example:

DOC_001
DOC_002
DOC_003

Each document contains:

Document ID

Name

Type

Date

Source

Description

Reliability

Related people

Related facts

Related issues

Example:

Document ID: DOC_003
Name: Marriage Certificate
Type: Civil Record
Date: 2024-06-15
Source: Client
Description: Certified copy provided by client
Reliability: High

10. Document Types
Potential document types:

Passport

Birth Certificate

Marriage Certificate

Divorce Decree

Employment Record

Pay Statement

Tax Record

Immigration Notice

Visa Record

Travel Record

Court Record

Police Record

Medical Record

School Record

Affidavit

Correspondence

Photograph

Government Form

Other

11. Facts
Facts are individual pieces of information extracted from the case.

Each fact should have:

Fact ID

Statement

Source

Classification

Confidence

Related person

Related document

Notes

Example:

Fact ID: FACT_014

Statement:
Client states that they entered the United States in June 2019.

Source:
Client interview.

Classification:
Client Reported.

Confidence:
Medium.

12. Fact Classification
Allowed classifications:

Verified
Supported by reliable evidence.

Client Reported
Reported by the client but not independently verified.

Unverified
Information exists but supporting evidence has not been confirmed.

Unknown
The information is not currently available.

Conflicting
Different sources provide inconsistent information.

13. Confidence
Confidence levels:

High

Medium

Low

Unknown

Confidence should describe confidence in the information currently available.

It should not automatically mean that a legal conclusion is correct.

14. Timeline Events
Each event contains:

Event ID

Date

Date precision

Event description

Source

Confidence

Related people

Related documents

Notes

Example:

Event ID: EVENT_004

Date:
2019-06

Date Precision:
Month

Event:
Client reports entering the United States.

Source:
Client statement.

Confidence:
Medium.

15. Date Precision
Allowed values:

Exact

Approximate

Month

Year

Unknown

The system should preserve uncertainty rather than inventing an exact date.

16. Issues
Each issue contains:

Issue ID

Title

Description

Related facts

Related documents

Status

Priority

Questions

Notes

Example:

Issue ID: ISSUE_002

Title:
Conflicting Entry Information

Description:
The date reported by the client differs from the date appearing
in another document.

Status:
Open

Priority:
Needs Review

17. Issue Status
Allowed values:

Open

Investigating

Resolved

Attorney Review

The trainee should be able to update the status.

18. Issue Priority
Initial values:

Informational

Needs Attention

Attorney Review

Priority does not mean that the software has determined a legal outcome.

19. Research Questions
Each research question contains:

Research ID

Question

Reason

Related issue

Status

Proposition

Source

Citation

Verification

Notes

Example:

Research ID: RESEARCH_003

Question:
What authority governs the relevant procedural issue?

Reason:
The case contains facts requiring further legal research.

Status:
Open

Verification:
Not Yet Verified

20. Research Status
Allowed values:

Not Started

In Progress

Completed

Needs Verification

21. Source Verification
Each legal research entry should identify whether the source has been verified.

Values:

Not Verified

Partially Verified

Verified

The application should encourage verification against authoritative sources.

22. Deadlines
Each deadline contains:

Deadline ID

Description

Date

Source

Internal deadline

Status

Notes

Example:

Deadline ID: DEADLINE_001

Description:
Response deadline stated in fictional notice.

Date:
2026-10-15

Source:
DOC_007

Internal Deadline:
2026-10-10

Status:
Open

The training system should not independently determine legal deadlines without appropriate authority and verification.

23. Attorney Escalation
Each escalation contains:

Escalation ID

Issue

Relevant Facts

Evidence

Missing Information

Research Completed

Authority

Question for Attorney

Status

Example:

Issue:
Conflicting immigration history.

Relevant Facts:
Two documents contain different dates.

Evidence:
DOC_003 and DOC_007.

Missing Information:
Original government record.

Research Completed:
Research question identified.

Authority:
To be verified.

Question for Attorney:
What additional information or documentation should be obtained
before proceeding?

24. Communication
Each communication contains:

Communication ID

Type

Recipient

Subject

Draft

Related issue

Status

Notes

Types:

Document Request

Clarification Request

Follow-Up

25. Quality Control
Each case contains a QC checklist.

Required checks:

Facts reviewed
Documents reviewed
Timeline completed
Conflicts identified
Missing information identified
Research documented
Sources verified
Attorney issues identified
Communication reviewed
Deadline checked

26. Submission
A submission contains:

Submission ID

Case ID

Version

Date

Facts

Timeline

Issues

Research

Escalation

Communication

QC

Trainee notes

Once submitted, the original submission should remain preserved.

27. Submission Versions
If a trainee revises work after feedback:

Submission 1
     ↓
Evaluation
     ↓
Remediation
     ↓
Submission 2

Do not overwrite the original submission.

This allows the system to measure improvement.

28. Evaluation Targets
A case may contain hidden instructor/evaluation information.

This can include:

Expected facts

Important documents

Expected issues

Common mistakes

Required research areas

Escalation triggers

Skill targets

This information should not be shown to the trainee before evaluation.

29. Expected Facts
Example:

EXPECTED_FACT_001

The client reports entering the United States in 2019.

EXPECTED_FACT_002

A government document contains a different entry date.

The trainee does not need to use the exact wording.

The system evaluates whether the important information was recognized.

30. Expected Issues
Example:

EXPECTED_ISSUE_001

Conflicting entry information requires further investigation.

The system should evaluate whether the trainee identified the underlying problem rather than requiring an exact phrase.

31. Common Errors
Cases may identify common trainee mistakes.

Examples:

Treating client statements as verified facts

Ignoring conflicting documents

Assuming missing information

Failing to identify an issue

Citing secondary material without checking primary authority

Making an unsupported legal conclusion

Failing to escalate an uncertain issue

32. Skill Targets
Each case identifies the skills it is intended to test.

Example:

Fact Handling
Document Review
Timeline Construction
Issue Spotting
Source Verification
Attorney Escalation
Quality Control

33. Difficulty Factors
Difficulty may increase based on:

Number of documents

Number of people

Timeline complexity

Conflicting facts

Number of issues

Research complexity

Missing evidence

Prior immigration history

Multiple interacting issues

Difficulty should not be based solely on case length.

34. Case Structure
The final human-readable case format should approximately follow:

# CASE_001 — Case Title

## Metadata

## Scenario

## Training Objectives

## Client

## People

## Documents

## Known Facts

## Timeline Information

## Assignment

## Hidden Evaluation Targets

### Expected Facts

### Expected Issues

### Common Errors

### Skill Targets

35. Case Authoring Rules
Cases must be:

Fictional

Educational

Internally consistent unless inconsistency is intentional

Clearly labeled as simulations

Appropriate for training

Structured enough for evaluation

Do not use real client confidential information.

36. Intentional Ambiguity
Some cases should intentionally contain ambiguity.

Examples:

Conflicting dates

Missing documents

Unclear statements

Incomplete records

Conflicting accounts

The purpose is to teach the trainee to recognize uncertainty.

The trainee should not be rewarded for inventing missing information.

37. Research Freshness
Legal rules can change.

Cases should therefore distinguish:

Historical training fact

from:

Current legal authority

When the application eventually provides legal research assistance, current authority should be verified rather than assumed from training data.

38. AI Case Context
When AI assistance is used, the application should provide the AI only the context necessary for the current task.

Potential context:

Case metadata

Relevant facts

Relevant documents

Relevant timeline

Relevant issues

Trainee's work

Training mode

Evaluation rules when appropriate

Hidden evaluation targets should not automatically be exposed to the trainee through the AI.

39. Case Privacy
All initial cases are fictional.

The system should never require real client information to function.

If the application later supports user-created cases, privacy and access controls must be implemented before real confidential information is permitted.

40. Case Validation
Before a case becomes active, verify:

Case ID is unique

Required metadata exists

Client information is complete

Documents are referenced correctly

Facts have sources

Timeline dates are internally consistent unless intentionally conflicting

Issues are defined

Research objectives exist

Evaluation targets exist

Skill targets exist

41. Case Completion
A trainee completes a case when:

Required work is submitted.

QC is completed.

Evaluation is generated.

Skill assessment is recorded.

Feedback is reviewed.

42. Case Progress
Possible case states:

Not Started
In Progress
Submitted
Evaluated
Remediation
Completed

43. Future Case Types
Future cases may include:

Simple family-based matter

Adjustment of status

Naturalization

Employment immigration

Consular processing

Humanitarian matter

Removal-related simulation

Complex family history

Prior immigration violation

Conflicting government records

Evidence-heavy case

Research-heavy case

44. Case Design Principle
A good training case should not simply test whether the trainee knows a legal rule.

It should test whether the trainee can:

Gather information.

Distinguish fact from assumption.

Organize evidence.

Identify uncertainty.

Identify questions requiring research.

Recognize matters requiring attorney review.

Communicate clearly.

Perform quality control.

45. Core Principle
The system should teach professional judgment boundaries.

The trainee should learn:

"What do I know?"

"What don't I know?"

"What evidence supports this?"

"What needs verification?"

"What needs research?"

"What should be escalated?"

"What can I safely document without making a legal conclusion?"

That distinction is central to the training system.

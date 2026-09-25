# Immigration Paralegal Lab — Build Plan

## Purpose

This document is the step-by-step development roadmap for the Immigration Paralegal Lab.

The goal is to move from the current GitHub documentation repository to a functioning private training application.

The project should be built incrementally.

Do not attempt to build the entire system at once.

---

# Phase 0 — Planning

## Status

Complete.

Created:

- README.md
- CURRICULUM.md
- EVALUATION_RUBRIC.md
- Case files
- AI training specifications
- AI prompts
- Data model
- Technical stack
- MVP specification
- Screen specification
- Project structure

Goal:

Define what the application should do before writing significant code.

---

# Phase 1 — Local Development Setup

## Goal

Prepare the home Windows computer for development.

Install:

- Node.js
- Git
- Visual Studio Code

Verify:

```text
node --version
npm --version
git --version
Phase 2 — Create Next.js Application
Goal
Create the initial application.

Technology:

Next.js

TypeScript

React

Tailwind CSS

Initial project:

immigration-paralegal-lab

The project should run locally.

Expected result:

The browser displays the default application or initial custom dashboard.

Phase 3 — Connect GitHub
Goal
Connect the local application to the existing GitHub repository.

Workflow:

Local Computer
      ↓
Git
      ↓
GitHub Repository

Verify:

Local files exist.

Git recognizes the repository.

Changes can be committed.

Changes can be pushed to GitHub.

Phase 4 — First Dashboard
Goal
Replace the default Next.js page with the application's dashboard.

Create:

app/page.tsx

Initial dashboard should display:

Immigration Paralegal Lab

Your Training Dashboard

Cases Completed: 0

Cases In Progress: 0

Current Training Level:
Beginner

[Browse Cases]

Do not add AI yet.

Phase 5 — Case Library
Goal
Allow the trainee to see available cases.

Create:

app/cases/page.tsx

Display:

Case ID

Title

Practice area

Difficulty

Estimated time

Start button

Initially load cases from static files.

Phase 6 — Case Introduction
Goal
Allow the trainee to select a case.

Create:

app/cases/[caseId]/page.tsx

The page should display:

Case title

Description

Difficulty

Objectives

Estimated time

Instructions

Button:

"Start Case"

Phase 7 — Case Workspace
Goal
Create the main training environment.

Create:

app/cases/[caseId]/workspace/page.tsx

Initial navigation:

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

At first, these can be simple sections.

Phase 8 — Case Data Loading
Goal
Make CASE_001 load dynamically.

The application should:

Receive the case ID.

Find the corresponding case.

Load the case information.

Display it.

Example:

/cases/CASE_001

loads:

cases/CASE_001.md

Phase 9 — Document Review
Goal
Allow the trainee to review fictional case documents.

Display:

Document name

Category

Date

Description

Status

Notes

The trainee should be able to identify relevant information.

Phase 10 — Fact Workspace
Goal
Allow the trainee to record facts.

Fields:

Fact

Source

Classification

Confidence

Notes

Classifications:

Verified

Client Reported

Unverified

Unknown

Conflicting

Phase 11 — Timeline
Goal
Allow the trainee to construct a case timeline.

Fields:

Date

Date precision

Event

Source

Confidence

Notes

Support:

Exact

Approximate

Month

Year

Unknown

Phase 12 — Issue Tracker
Goal
Allow the trainee to identify issues.

Fields:

Title

Description

Related facts

Related documents

Status

Notes

Statuses:

Open

Investigating

Resolved

Attorney Review

Phase 13 — Research Workspace
Goal
Allow the trainee to record research.

Fields:

Research question

Proposition

Source

Citation

Verification status

Notes

Initial version:

Manual entry only.

Automated legal research comes later.

Phase 14 — Deadline Tracker
Goal
Allow the trainee to record deadlines.

Fields:

Deadline

Source

Internal deadline

Status

Notes

Initial version:

Manual entry.

Phase 15 — Attorney Escalation
Goal
Teach the trainee how to prepare an issue for attorney review.

Required sections:

Issue

Relevant facts

Evidence

Missing information

Research completed

Authority

Question for attorney

The application should encourage organized escalation rather than unsupported legal conclusions.

Phase 16 — Client Communication
Goal
Allow the trainee to practice professional communication.

Initial templates:

Document request

Clarification request

Follow-up

The application should evaluate:

Accuracy

Clarity

Professional tone

Appropriate boundaries

Phase 17 — Quality Control
Goal
Create a final case-review checklist.

Checklist:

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

Phase 18 — Submission
Goal
Allow the trainee to submit completed casework.

Before submission:

Display incomplete required sections.

After submission:

Freeze the original submission version.

Future revisions should create a new version.

Phase 19 — Evaluation Interface
Goal
Create the evaluation screen before connecting the AI.

Display:

Summary

Strengths

Missed issues

Fact handling

Document review

Timeline

Research

Issue spotting

Escalation

Communication

Quality control

Skill assessments

Initially, test with manually created evaluation data.

Phase 20 — Skill Profile
Goal
Track skill development.

Skills:

Fact Handling

Document Review

Timeline Construction

Issue Spotting

Legal Research

Source Verification

Writing

Client Communication

Attorney Escalation

Quality Control

Responsible AI Use

Levels:

0 — Missing

1 — Major Problems

2 — Developing

3 — Functional

4 — Strong

5 — Excellent

Phase 21 — Database
Goal
Introduce persistent storage.

Technology:

PostgreSQL

ORM:

Prisma

Create:

prisma/schema.prisma

Move important application data from temporary local state into the database.

Phase 22 — Persistent Progress
Goal
Allow the trainee to leave and return without losing work.

Persist:

Case progress

Facts

Timeline

Issues

Research

Deadlines

Escalations

Communications

Submissions

Evaluations

Skill history

Phase 23 — AI Service
Goal
Connect the application to an AI provider.

Create:

lib/ai.ts

The application should communicate with the AI through this abstraction rather than directly calling the provider throughout the codebase.

Phase 24 — AI Supervisor
Goal
Add the AI panel to the case workspace.

Capabilities:

Ask questions

Provide guidance

Ask Socratic questions

Explain concepts

Review work

Provide hints

The AI should use the current case context.

Phase 25 — Hint System
Goal
Implement progressive hints.

Level 1:

General direction.

Level 2:

Focused guidance.

Level 3:

Specific guidance.

Track hint usage.

The AI should avoid immediately revealing hidden evaluation targets.

Phase 26 — AI Evaluation
Goal
Allow the AI to evaluate submitted work.

The AI should compare the submission against:

Case facts

Expected issues

Training objectives

Evaluation rubric

Output:

Strengths

Missed issues

Errors

Recommendations

Skill assessments

Phase 27 — AI Safety and Accuracy Testing
Goal
Test the AI before relying on it.

Test for:

Fabricated citations

Fabricated facts

Unsupported legal conclusions

Excessive certainty

Missed factual conflicts

Incorrect fact classification

Incorrect escalation

Failure to recognize uncertainty

Outdated information

The application should clearly distinguish AI-generated material from verified legal authority.

Phase 28 — Remediation
Goal
Turn weaknesses into additional training.

Example:

Weak skill:

Source Verification

Remediation:

Find primary authority supporting three propositions and document the verification process.

The system should track:

Assigned exercise

Attempt

Result

Skill change

Phase 29 — Training Progression
Goal
Select future cases based on demonstrated skill.

The system should consider:

Skill weaknesses

Repeated errors

Case difficulty

Hint usage

Remediation

Recent improvement

Do not advance difficulty based only on the number of cases completed.

Phase 30 — Testing
Goal
Create automated tests.

Test:

Pages

Components

Database operations

Case loading

Submissions

Evaluation logic

AI behavior

Data validation

Phase 31 — UI Polish
Goal
Improve usability after functionality works.

Add:

Better navigation

Loading states

Error states

Save indicators

Responsive design

Accessibility

Consistent styling

Do not spend significant time polishing the interface before the core workflow works.

Phase 32 — Security Review
Goal
Prepare the application for private deployment.

Review:

Authentication

Authorization

Environment variables

API keys

Database security

Data storage

Logging

User access

File uploads

Do not use real client confidential information.

Phase 33 — Private Deployment
Goal
Deploy the application for personal use.

Possible infrastructure:

Vercel

Managed PostgreSQL

Secure authentication

AI provider

The deployment should remain private.

Phase 34 — Portfolio Development
After sufficient training, the application may eventually help organize evidence of skills developed through simulation.

Potential outputs:

Training history

Completed case simulations

Skill development

Research exercises

Writing exercises

Quality-control exercises

These should be clearly labeled as simulated training rather than professional legal employment.

Phase 35 — Future Expansion
Potential future modules:

Family-based immigration

Employment-based immigration

Humanitarian immigration

Removal defense simulations

Consular processing

Naturalization

FOIA workflow

Government forms

Evidence organization

Legal writing

Interview preparation

Professional communication

Each new module should use the same underlying training framework.

Development Rules
Rule 1
Build one feature at a time.

Rule 2
Run the application after meaningful changes.

Rule 3
Commit working changes.

Rule 4
Do not commit secrets.

Rule 5
Do not use real client information.

Rule 6
Do not rely on AI-generated legal authority without verification.

Rule 7
Do not add complex infrastructure unless the application actually needs it.

Rule 8
Keep the code understandable.

Rule 9
Keep the training philosophy separate from the software implementation.

Rule 10
The application should teach the trainee to become less dependent on AI over time.

First Home Session
When development begins at home, complete only these steps first:

Install Node.js.

Install Git.

Install Visual Studio Code.

Clone the GitHub repository.

Create the Next.js application structure.

Run the application locally.

Replace the default page with the Immigration Paralegal Lab dashboard.

Commit the first working version.

Push it to GitHub.

Do not begin PostgreSQL or AI integration until the basic application runs.

First Definition of Success
The first successful build is:

Open browser
     ↓
Dashboard
     ↓
Cases
     ↓
CASE_001
     ↓
Case Introduction
     ↓
Case Workspace

If that works, the project has officially moved from documentation into software development.

Long-Term Definition of Success
The project succeeds if it provides a structured environment where the trainee can repeatedly practice:

Reviewing facts

Reviewing documents

Building timelines

Spotting issues

Performing legal research

Verifying sources

Preparing attorney escalations

Drafting professional communications

Performing quality control

Receiving feedback

Correcting mistakes

Demonstrating improvement

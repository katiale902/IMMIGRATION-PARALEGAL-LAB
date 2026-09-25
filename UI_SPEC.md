# Immigration Paralegal Lab — UI Specification

## Purpose

This document defines the user interface for the Immigration Paralegal Lab.

The interface should feel like a professional training and case-management environment rather than a generic chatbot.

The application should prioritize:

- Clarity
- Professionalism
- Ease of navigation
- Case organization
- Progress visibility
- Focused AI interaction

---

# 1. Global Navigation

The application should have a persistent navigation menu.

## Navigation Items

- Dashboard
- Training
- Cases
- Research
- Assignments
- Skills
- Portfolio
- Settings

---

# 2. Dashboard

The Dashboard is the user's home screen.

## Header

Display:

"Immigration Paralegal Lab"

Subheading:

"Your private training environment"

---

## Progress Summary

Display cards for:

- Overall Progress
- Current Level
- Cases Completed
- Assignments Completed

---

## Skill Overview

Display the trainee's strongest and weakest skill areas.

Example:

Legal Research
████████░░ 80%

Legal Writing
██████░░░░ 60%

Case Management
█████████░ 90%

Issue Spotting
███████░░░ 70%

---

## Recommended Training

Display:

"Recommended Next"

Include:

- Assignment name
- Reason for recommendation
- Difficulty
- Estimated time

Example:

Case Summary Exercise

Reason:

"Recent submissions show an opportunity to improve factual organization."

Button:

Start Exercise

---

## Active Cases

Display currently active simulations.

Example:

CASE-001

Family-Based Adjustment

Progress: 42%

Button:

Continue Case

---

# 3. Training Page

Displays all curriculum modules.

## Module Card

Each module should show:

- Module title
- Description
- Difficulty
- Progress
- Number of lessons
- Estimated completion time

Example:

Family-Based Immigration

Progress: 25%

6 Lessons

Estimated Time: 3 hours

Button:

Continue

---

# 4. Lesson Page

Displays:

- Module title
- Lesson title
- Lesson content
- Key concepts
- Examples
- Knowledge checks
- Related skills

Buttons:

Previous

Next

---

# 5. Cases Page

Displays the fictional case library.

## Filters

Allow filtering by:

- Difficulty
- Case type
- Status
- Skill
- Completion

---

## Case Card

Display:

Case Number

Case Title

Case Type

Difficulty

Progress

Status

Example:

CASE-001

Family-Based Immigration

Difficulty: Level 1

Progress: 42%

Status: Active

Button:

Open Case

---

# 6. Case Overview

When a case is opened, display:

## Case Header

Case number

Case title

Difficulty

Status

---

## Client

Display:

- Name
- Date of birth
- Country of citizenship
- Residence
- Case objective

---

## Case Sections

Navigation tabs:

- Overview
- Facts
- Timeline
- Documents
- Assignments
- Research
- Notes
- AI Supervisor

---

# 7. Case Facts

Display facts in categories.

Categories:

- Identity
- Immigration
- Family
- Employment
- Criminal
- Travel
- Education
- Financial
- Procedural

Each fact should display:

- Fact
- Source
- Verified / Unverified
- Importance

---

# 8. Timeline

Display a visual timeline.

Example:

2018
|
Entry into United States
|
2021
|
Second visit
|
2024
|
Current entry
|
2024
|
Marriage
|
2025
|
Current case

Each event should display:

- Date
- Event
- Source
- Verification status

---

# 9. Documents

Display all fictional case documents.

## Document Card

Show:

- Document name
- Document type
- Date
- Availability
- Review status

Example:

Passport

Identity Document

Available

Reviewed: No

Button:

Open

---

# 10. Document Viewer

The document viewer should eventually allow:

- View
- Zoom
- Search
- Notes
- Highlighting
- Flagging
- Add to evidence index

Future versions may support PDF files.

---

# 11. Assignments

Display assignments associated with the case.

Each assignment shows:

- Title
- Type
- Difficulty
- Skills evaluated
- Status
- Score if completed

Example:

Initial Case Review

Type:

Issue Spotting

Status:

Not Started

Estimated Time:

60 minutes

Button:

Start

---

# 12. Assignment Workspace

This is one of the most important screens.

Layout:

LEFT SIDE

Case information

Documents

Assignment instructions

RIGHT SIDE

Trainee workspace

---

## Assignment Header

Display:

Assignment title

Difficulty

Estimated time

Skills evaluated

---

## Instructions

Display the attorney's assignment.

Example:

"Please conduct the initial case review..."

---

## Work Area

The trainee can write their response.

Controls:

Save Draft

Submit

Ask for Hint

---

# 13. Hint System

The trainee may request a hint.

Hints should be progressive.

## Hint Level 1

Ask a guiding question.

## Hint Level 2

Identify the relevant category.

## Hint Level 3

Provide a more specific direction.

## Hint Level 4

Provide substantial instructional guidance.

The system should record hints used.

Using many hints may affect certain assessment types.

---

# 14. AI Supervisor

The AI Supervisor should appear as a contextual panel.

Possible roles:

- Supervising Attorney
- Senior Paralegal
- Research Coach
- Client
- Opposing Counsel

The trainee selects the appropriate role when allowed.

---

# 15. AI Chat Interface

Display:

Role

Conversation

Message input

Send button

---

## AI Behavior

The AI should understand the current:

- Case
- Assignment
- Trainee skill level
- Previous attempts
- Available documents

The AI should not automatically reveal the answer.

---

# 16. Research Workspace

The Research page should allow the trainee to create research entries.

## Research Question

Text field.

## Search Terms

Text field.

## Authority

Fields:

- Authority type
- Citation
- Title
- Court/Agency
- Date
- URL

## Proposition

"What does this authority establish?"

## Verification

Checkbox:

"I verified this authority against the original source."

## Notes

Free-text notes.

---

# 17. Research Table

Display:

| Authority | Type | Citation | Verified | Case |
|---|---|---|---|---|

Allow sorting and filtering.

---

# 18. Skills Page

Display all competency categories.

Example:

## Legal Research

Current Level: 3 / 4

Progress:

████████░░

Skills:

- Research Question Identification
- Statutory Research
- Regulatory Research
- Case Law Research
- Citation Verification

---

# 19. Skill Detail

When a skill is opened, display:

- Current level
- Target level
- Average score
- Attempts
- Recent performance
- Strengths
- Weaknesses
- Recommended exercises

---

# 20. Assignment Results

After grading, display:

## Score

Overall score.

## Skill Scores

Show each evaluated skill.

Example:

Issue Spotting

4 / 5

Legal Research

3 / 5

Organization

4 / 5

---

## Feedback

Sections:

- What You Did Well
- Errors
- Missing Issues
- Research Problems
- Escalation Problems
- Recommended Improvements

---

## Next Step

Display a recommended exercise.

Button:

Practice This Skill

---

# 21. Portfolio

Displays selected simulated work.

Each item should be labeled:

"SIMULATED TRAINING WORK"

Never represent portfolio items as actual client work.

---

# 22. Settings

Settings should include:

- Account
- AI preferences
- Training difficulty
- Notification preferences
- Data export
- Delete training data

---

# 23. Responsive Design

The application should work on:

- Desktop
- Laptop
- Tablet
- Mobile

Desktop is the initial priority.

---

# 24. Visual Style

The application should look like professional legal software.

Preferred characteristics:

- Clean
- Minimal
- Professional
- Neutral colors
- Strong typography
- Clear information hierarchy
- Limited decorative elements

Avoid:

- Excessive animations
- Cartoon styling
- Gamification that makes legal training feel trivial
- Overly complicated dashboards

---

# 25. Color System

Primary:

Dark Navy

Secondary:

Slate

Accent:

Muted Blue

Success:

Green

Warning:

Amber

Error:

Red

Background:

Light Gray / White

Dark mode may be added later.

---

# 26. Accessibility

The application should support:

- Keyboard navigation
- Clear focus indicators
- Adequate color contrast
- Screen-reader-friendly labels
- Descriptive buttons
- Accessible form fields
- Resizable text

---

# 27. Version 1 Screens

The first working version only needs:

1. Dashboard
2. Training
3. Cases
4. Case Overview
5. Assignment
6. AI Feedback
7. Skills

The following can be added later:

- Research workspace
- Document viewer
- Portfolio
- Advanced settings
- Voice interface

---

# 28. Core User Flow

The primary training loop is:

Dashboard
↓
Recommended Assignment
↓
Case
↓
Assignment
↓
Research / Analysis
↓
Submission
↓
AI Review
↓
Skill Score
↓
Feedback
↓
Recommended Practice
↓
Next Assignment

---

# 29. Design Principle

The application should feel like a trainee is working inside a professional immigration law office.

The interface should reinforce professional habits:

- Read the file.
- Verify facts.
- Research authority.
- Organize information.
- Draft carefully.
- Identify uncertainty.
- Escalate appropriately.
- Review before submission.

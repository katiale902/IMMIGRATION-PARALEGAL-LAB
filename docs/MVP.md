# Immigration Paralegal Lab — MVP

## Purpose

The MVP is the smallest functional version of the Immigration Paralegal Lab.

The MVP should provide a complete training loop:

SELECT CASE

→ REVIEW CASE

→ COMPLETE WORK

→ ASK AI FOR GUIDANCE

→ SUBMIT

→ RECEIVE FEEDBACK

→ REVIEW SKILLS

→ CONTINUE TRAINING

The MVP is intentionally limited.

---

# 1. MVP User

The initial application has one primary user:

The trainee.

The trainee is the owner/operator of the private training environment.

No multi-user functionality is required for Version 1.

---

# 2. MVP Environment

Development:

Local Windows computer.

Source control:

GitHub.

Frontend:

Next.js + TypeScript.

Database:

PostgreSQL.

ORM:

Prisma.

AI:

Provider abstraction allowing an AI API to be connected.

---

# 3. MVP Dashboard

The Dashboard must display:

- Cases available
- Cases completed
- Cases in progress
- Current skill profile
- Recommended next case
- Recent evaluation

Example:

```text
Immigration Paralegal Lab

Cases Completed: 4

Current Level: Intermediate

Recent Skills:
Fact Handling        4
Document Review      3
Research             2
Issue Spotting       3
Escalation           3

Continue Training

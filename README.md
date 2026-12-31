# Immigration Paralegal Lab

A responsive, browser-based training app foundation for iPad and desktop. It supports a training flow through a dashboard, fictional case library and workspace, research practice, skill progress, and a training completion record.

**Want to help?** [Review fictional training scenarios or focus-friendly navigation](https://github.com/katiale902/IMMIGRATION-PARALEGAL-LAB/issues/4). Feedback on the learning experience is welcome; do not share client records or personal immigration information.

[More projects by Katia](https://github.com/katiale902)

## Run locally

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in a browser. Use `npm run build` to create a production build.

## Current routes

- `/` — training dashboard
- `/cases` — fictional case library
- `/cases/case-001` — case overview
- `/cases/case-001/workspace` — responsive case workspace
- `/research` — research practice and notes
- `/progress` — skill progress overview
- `/completion` — completion checklist and printable training record
- `/settings` — workspace preferences

The completion record is deliberately an educational record, not a professional credential or a verified assessment of work readiness. The app does not certify licensure, qualification, or authorization to provide legal services. Training is simulated and does not replace attorney supervision.

## Product direction

The interface is responsive for iPad portrait/landscape and wide desktop screens, with touch-friendly controls and layouts that reorganize for smaller screens. Case content remains fictional; the first mission has local saved work and self-reported progress. Private accounts, verified evaluations, AI review and a backend are not implemented yet.

## Design standard

See [DESIGN.md](DESIGN.md) for the project-specific visual contract and [portfolio UI/UX workflow](.agents/skills/portfolio-ui-ux/SKILL.md) for interface changes and review.

## Focus-first training mission (review branch)

The proposed first interactive mission is **Case 001 — The Missing Entry Record**,
using the fictional scenario in `cases/CASE_001.md` and corresponding evaluation
specification. It is deliberately distinct from the alternate root-level CASE_001
scenario. The color-coded case desk leads to four individually saved work products:
fact classification, chronology, missing evidence, and attorney-facing notes.
Select a 5-, 15-, or 30-minute focus preference. The preference adjusts session
guidance without a timer, penalty, or mandatory pace. A trainee may revisit any
task. The work-product completion flags and final review checklist are self-reported;
no attorney/AI assessment or inferred competency score is provided.

Other displayed cases (004, 007, 010) are labeled previews and use their actual
case-document titles, without pretending to have interactive assignments. The
research page connects to the evidence exercise; a standalone research log is
not yet implemented. The printable record is available only after this mission's
four work products and self-review are marked complete. It is not a certificate
of professional qualification or program graduation.

### Saved activity and testing

Work products and focus preference are stored in unencrypted local browser
storage under `immigration-paralegal-lab-training-v1`. Use fictional data only.
Malformed records are preserved rather than overwritten; concurrent-tab changes
block further writes until reload. There is no authentication, backup export,
synchronization, AI integration, or legal source verification service. Clearing
browser data can remove work. Copy unsaved text before leaving if saving fails.

Run the dependency-free state tests using Node.js 22.18+ (or Node 24):
```sh
node --experimental-strip-types --test tests/training.test.mjs
```
On this review branch five tests passed with Node 24. Production build was
attempted but Next.js is not installed in the review environment; dependency
installation was not performed. Browser, accessibility, and device verification
are pending. No deployment or new GitHub Actions.

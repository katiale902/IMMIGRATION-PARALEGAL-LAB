# Immigration Paralegal Lab

A responsive, browser-based training app foundation for iPad and desktop. It supports a training flow through a dashboard, fictional case library and workspace, research practice, skill progress, and a training completion record.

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

The interface is responsive for iPad portrait/landscape and wide desktop screens, with touch-friendly controls and layouts that reorganize for smaller screens. Current case and progress content is sample data; persistent accounts, saved work, verified evaluations, AI review, and a backend are not implemented yet.

## Design standard

See [DESIGN.md](DESIGN.md) for the project-specific visual contract and [portfolio UI/UX workflow](.agents/skills/portfolio-ui-ux/SKILL.md) for interface changes and review.

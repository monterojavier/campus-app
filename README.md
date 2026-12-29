# CampusConnect — BMCC AI Engineering (January 2027)

Student-facing code for the CUNY BMCC AI Engineering course. This repository evolves from a **Colleges/Campuses CRUD app** into an **AI-powered Campus Advisor** while we practice AI-assisted software engineering.

**Course:** January 4–25, 2027 · 15 sessions / 57 hours (4 hours Mon–Thu, 3 hours Friday; no class January 18).

## Get started

Requires Node.js 20+ and Git. No dependencies or AI API key are needed for the starter.

```bash
git clone https://github.com/monterojavier/bmcc-ai-course-january2027.git
cd bmcc-ai-course-january2027
npm test
npm start
```

Open http://localhost:3000. All records are fictional and stored **in memory**; restarting the server resets them.

## What exists on day one

- `GET /api/health`
- `GET /api/colleges`
- `POST /api/colleges`
- `GET /api/campuses` (optionally `?collegeId=1`)
- `POST /api/campuses`
- `POST /api/ai/advisor` is intentionally disabled (501) until the instructor configures an adapter in a later lesson.

We will add `PUT /api/colleges/:id` during the first workshop. Do **not** assume a coding agent's answer is correct: inspect changes and run positive and negative checks.

## Course navigation

- [Full schedule and checkpoints](docs/course-schedule.md)
- [Week 1 workshop prompts](workshops/week-01/)
- [How to verify AI-assisted work](docs/verification-and-ai-use.md)
- [Google Drive teaching material](https://drive.google.com/drive/folders/1h5RFvs5VC4QXTnyzb04nXwgS4iNPVT5F)

## Lesson checkpoints

`main` starts at the Day 1 baseline. The instructor will publish new lesson checkpoint branches as the class progresses. `lesson-01-starter` is a stable copy of this starting state; completed solutions and unreleased assessments will **not** be published to the student repository in advance.

## Submission expectations

Submit a small, reviewable pull request (or evidence document) describing the intended behavior, tests performed, one negative case, what AI assisted with, and what you verified yourself. Never commit API keys, sensitive data, or student records.

**Note:** Some later demonstrations use offline simulations. A simulation is not a real model call or a standards-compliant MCP server unless explicitly labeled otherwise.

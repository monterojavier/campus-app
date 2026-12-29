# CampusConnect — Agent instructions

You are assisting with a **teaching repository**, not independently shipping a production application. The instructor leads all changes, reviews each diff, and approves commits.

## Verify before editing
- Read `README.md`, `server.mjs`, `server.test.mjs`, and the day's workshop instructions.
- First explain current behavior using code you inspected. Do not invent routes or data.
- Propose a short plan and wait for instructor approval before changing files when asked to plan.

## Engineering constraints
- Keep the project in plain JavaScript, Node.js built-in modules, and an in-memory fictional dataset until a lesson explicitly changes this.
- Preserve stable `college.id`, `campus.id`, and `campus.collegeId` relationships.
- Prefer minimal, reviewable diffs. Do not add libraries, database migrations, authentication systems, cloud services, or extra product features without a specific request.
- Treat API inputs as untrusted. Validate types and enforce permissions in code, not only prompts.
- Never commit credentials, personal student data, or real campus enrollment records.
- Do not silently bypass failing tests, weaken assertions, or edit the tests merely to produce a green run.
- When an AI-powered feature arrives, distinguish deterministic/mock logic from actual provider calls. Never claim a model was contacted unless verified.

## Required handoff for any coding task
1. Files changed and purpose.
2. Tests/commands actually executed and observed outputs.
3. One negative/failure case.
4. Assumptions and limitations.
5. Any AI-generated content the instructor must review.

Do **not** run a commit, push, or merge unless the instructor explicitly authorizes that action. The live demo should teach these decisions visibly.

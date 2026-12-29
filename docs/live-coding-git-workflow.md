# Instructor-led Git and AI-agent workflow

## What happens each class

We build **one cumulative Colleges/Campuses application**. Each lesson follows:
1. **Introduce the goal:** explain the user problem and the exact observable behavior.
2. **Show current code:** open the app and run `npm test` before asking the agent anything.
3. **Write the specification:** task, relevant files/data, constraints, and acceptance criteria.
4. **Demonstrate an agent interaction:** ask for a plan, review the plan, then give permission for a narrow edit. Day 1 is **manual first**; agents review the human-written route afterward.
5. **Inspect the diff and verify:** tests, actual HTTP responses, a negative case, and a remaining limitation.
6. **Publish the engineering evidence:** commit and push a live-demo branch, create a PR, review CI and merge only after verifying.
7. **Checkpoint:** preserve a known-good snapshot. Never publish assessment keys or future-day solutions in the student repo.

A live model/provider call is optional and must be explicitly identified. Offline examples are demonstrations, not evidence of model behavior.

## Instructor setup

```bash
git clone https://github.com/monterojavier/bmcc-ai-course-january2027.git
cd bmcc-ai-course-january2027
git fetch origin
git switch demo/lesson-01-prompt-engineering
node --version
npm test
npm start
```

Open http://localhost:3000 in a browser. In another terminal use `curl` or the browser for manual requests. No `npm install` is needed for the baseline.

**Access note:** The repository is private. Students cannot clone until invited or until you deliberately make a student-safe version accessible. Never turn it public just to fix a permission problem.

## Live-demo Git sequence

The branch is created in advance. For this first class:

```bash
git switch demo/lesson-01-prompt-engineering
git status
npm test
# Write and test the route during class; inspect any agent suggestion.
git diff --check
git diff
npm test
git add server.mjs server.test.mjs
git commit -m "feat: add verified college update route"
git push -u origin demo/lesson-01-prompt-engineering
```

Then open GitHub and make a PR to `main`, fill in the evidence template, review CI, and merge after the demo is verified. A green CI check means the configured tests passed; it does not prove every requirement is satisfied.

After the accepted PR is merged, save the checkpoint locally:

```bash
git switch main
git pull --ff-only
git tag lesson-01-complete
git push origin lesson-01-complete
```

**Do not push a `lesson-01-complete` tag until the implementation actually exists and is tested.**

For the next day, start a new branch from the verified `main` state. If you need to re-run an earlier lesson, use its saved starter branch/commit instead of resetting or force-pushing `main`.

## Working with Claude Code or Codex

Suggested prompt flow:
- **Plan only:** "Read AGENTS.md, the workshop, and relevant code. Summarize current behavior and propose the smallest safe plan. Do not edit."
- **Constrained change:** "Implement only the approved endpoint. Preserve IDs and relationships. Do not add dependencies or make unrelated changes. Show the diff."
- **Review:** "Audit the current diff against the acceptance criteria. Identify missing negative cases, risks, and any assertion you cannot verify. Do not modify files."
- **Evidence:** "Summarize the commands actually run and observed results. Do not claim a passing test you did not execute."

The instructor must check the working tree, tests, and API responses independently. A model completion message is not proof.

## Teaching without breakout rooms

Narrate every decision on screen. Before running each command, ask for a quick prediction aloud or in chat. Make code-along optional. No peer group work is required; maintain one shared demo path and a backup checkout for unexpected failures.

## Instructor solutions and assessments

Do not store unreleased answers in this student-facing repository, **even on a private branch**; repo members may read those branches. Keep those in instructor-only Drive storage or a separate repo with different access. Existing course source kits can remain private, but are not student deliverables.

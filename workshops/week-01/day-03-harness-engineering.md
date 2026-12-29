# Day 3 — Harness Engineering

**January 6, 2027 · 4 hours · instructor-led**

**Goal:** show how rules, tools, permissions, environment, feedback and stop conditions bound an AI coding agent. Separately, show the backend path for an AI-powered Campus Advisor.

## Live demonstration
1. On the verified prior-day branch, run `npm test` and inspect the app's route boundary.
2. Compare the prompts "fix my app" vs. "only change named files, run node tests, report evidence".
3. Trace `POST /api/ai/advisor`: user question → backend validation → factual campus records → adapter → validated response.
4. Run an instructor-prepared MOCK demonstration if available, and label it **deterministic, not a model call**.
5. Demonstrate a blank question returning a safe client error and explain server-side key handling.
6. Explain an optional real provider call separately. Never paste keys into the client or repository.

**Discussion prompts:** Which tools should the agent access? Why is a server secret not put in the browser? What exactly does a mock test prove?

**Evidence:** a concise harness contract, a sequence diagram, one successful local example, one negative case, and limitations.

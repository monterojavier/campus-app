# Day 5 — Graph Engineering

**January 8, 2027 · 3 hours · instructor-led**

**Goal:** model the AI Campus Advisor as nodes, edges, state, and explicit success/failure branches.

## Live demonstration
1. Draw request → validate → retrieve campus facts → model/adapter → verify schema and IDs → answer.
2. Add a **no supporting facts** branch: do not invent a campus; return unknown.
3. Add an **invalid response** branch: safe failure or human review instead of silently accepting an invented ID.
4. Trace one supported campus question and one unsupported tuition question through the whole graph.
5. Compare a straight pipeline, bounded loop, and graph. Use the simplest structure that explains the real requirements.

**Discussion prompts:** Does every node need an AI model? What happens on the missing-data branch? What would a trace prove?

**Evidence:** diagram, two traces, a negative case, and honest limitations. A deterministic simulation must not be called a working agent platform.

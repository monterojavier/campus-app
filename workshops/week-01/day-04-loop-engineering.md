# Day 4 — Loop Engineering

**January 7, 2027 · 4 hours · instructor-led**

**Goal:** demonstrate plan → act → test → revise → stop, with a bounded attempt count, and validate responses from the Campus Advisor.

## Live demonstration
1. State an example `{answer, campusIds}` contract.
2. Show that answer must be nonempty text and `campusIds` must contain known integer IDs.
3. Test a valid response, `{answer:123,campusIds:[1]}`, and a made-up ID such as 999.
4. Demonstrate a fixed maximum of three attempts for a chosen retryable case; stop and escalate cases that need human review.
5. Document expected vs observed outputs and explain why valid JSON alone does not prove the answer's factual accuracy.

**Discussion prompts:** Which failures are retryable? Why shouldn't an agent loop forever? Why could a valid cited campus answer still be false?

**Evidence:** a validator, bounded-loop trace, one accepted result, one rejected result, and remaining uncertainty.

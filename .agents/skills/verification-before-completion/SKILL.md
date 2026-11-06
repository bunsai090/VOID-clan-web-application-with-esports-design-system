---
name: verification-before-completion
description: Use when about to claim work is complete, fixed, or passing, before committing or creating PRs - requires running verification commands and confirming output before making any success claims; evidence before assertions always.
---

# Verification Before Completion

## Overview

**Core principle:** Evidence before claims, always.  
Violating the letter of this rule is violating the spirit of this rule.

---

## The Iron Law

```text
NO COMPLETION CLAIMS WITHOUT FRESH VERIFICATION EVIDENCE.
```

If you have not executed the relevant verification command in this message turn, you cannot claim that code passes, builds, or is fixed.

---

## The Gate Function

Before claiming any status, reporting completion, or expressing satisfaction to the user:

1. **IDENTIFY:** Determine the exact command or test that proves the claim.
2. **RUN:** Execute the full verification command (fresh, complete, not truncated).
3. **READ:** Parse the complete output, check exit codes, and count failures or errors.
4. **VERIFY:** Does the actual output support the claim?
   - If **NO**: Report the real status with the output evidence and diagnose the issue.
   - If **YES**: State the claim accompanied by the supporting evidence.
5. **ONLY THEN:** Make the completion claim.

*Skipping any step is assuming, not verifying.*

---

## Common Failures

| Claim | Required Evidence | Unacceptable Assumptions |
| :--- | :--- | :--- |
| **Tests pass** | Test command output showing `0 failures` | Previous runs, "looks correct", "should pass" |
| **Linter clean** | Linter output showing `0 errors` | Partial checks, extrapolating from file edits |
| **Build succeeds** | Build tool exit code `0` | Linter passing, config looks valid |
| **Bug fixed** | Reproduction test runs and passes | Code modified, assumed resolved |
| **Regression test works** | Verified failure before fix, passing after | Test only run once after modification |
| **Requirements met** | Line-by-line acceptance criteria check | Generic "everything completed" statement |

---

## Red Flags - STOP Immediately

- Using speculative language: *"should work now"*, *"probably fixed"*, *"seems fine"*.
- Expressing satisfaction before verification (*"Great!"*, *"Done!"*, *"Fixed!"*).
- Preparing to commit, push, or open a PR without having run tests and build checks.
- Trusting subagent or tool success summaries without inspecting outputs.
- Relying on partial or scoped checks when full suites are available.
- Any phrasing implying success before inspecting raw command output.

---

## Rationalization Prevention

| Dangerous Rationalization | Mandatory Reality |
| :--- | :--- |
| *"It should work now with this change."* | Run the verification command to prove it. |
| *"I'm confident this is the right fix."* | Confidence is not evidence. Run the test. |
| *"Just this once, it's a tiny edit."* | No exceptions. Run the verification. |
| *"The typechecker passed, so the build will too."* | Typechecking is not compiling or bundling. Run the build. |
| *"The subagent reported success."* | Verify independently by inspecting test outputs and diffs. |
| *"A quick partial check is enough."* | Partial checks prove nothing about overall integrity. |


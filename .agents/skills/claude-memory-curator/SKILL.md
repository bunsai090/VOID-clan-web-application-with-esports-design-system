---
name: claude-memory-curator
description: Audit and safely curate agent memory, project instructions, rules, context files, and memory settings. Use when reviewing CLAUDE.md, GEMINI.md, AGENTS.md, or persistent scratchpads for bloat, contradictions, stale guidance, or sensitive secrets.
---

# Claude Memory Curator

A maintenance and curation skill designed to audit, clean, reorganize, and secure persistent agent instructions, memory banks, rules, and context files (such as `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, and `.agents/rules/`).

---

## 1. When to Use

Activate this skill when:
- Context files or memory guidelines have grown excessively long or noisy.
- Contradictory instructions exist between global, workspace, and local rule files.
- Stale commands, deprecated dependencies, or legacy paths linger in project documentation.
- The user asks to audit, prune, or review agent rules or instructions.
- Checking for accidental leaks of secrets, tokens, API keys, or private data in committed prompt guides.

---

## 2. Core Curation Principles

1. **High Signal-to-Noise Ratio:**
   - Keep always-on rules concise and focused on project-specific constraints.
   - Do not instruct models on general programming practices or concepts standard LLMs already know.
2. **Eliminate Contradictions:**
   - When conflicting instructions are found, determine the authoritative current standard and resolve the ambiguity.
3. **Safety & Secret Prevention:**
   - Immediately flag and purge hardcoded credentials, JWTs, API tokens, passwords, or personal identity info found in rule files.
4. **Separation of Concerns:**
   - **Rules (`GEMINI.md`, `AGENTS.md`, `CLAUDE.md`):** High-level coding conventions, architectural invariants, security rules.
   - **Skills (`.agents/skills/<name>/SKILL.md`):** Multi-step workflows, runbooks, and domain procedures loaded on demand.

---

## 3. Step-by-Step Audit Workflow

### Step 1: Discover & Inventory Memory Files
Locate all instruction and rule files across the repository:
- Project root: `CLAUDE.md`, `GEMINI.md`, `AGENTS.md`, `.cursorrules`
- Rules directory: `.agents/rules/*.md`
- Scratchpads & memory logs: Any active state files or persistent logs

### Step 2: Categorize Entries
Audit each rule and categorize it:
- **Keep (High Value):** Critical project conventions, non-standard build steps, active architectural decisions.
- **Prune (Redundant):** Generic tips ("write clean code", "use meaningful variable names"), duplicate entries.
- **Update (Stale):** Outdated commands, changed package managers (e.g. npm $\rightarrow$ pnpm), moved paths.
- **Extract (Workflow):** Complex multi-step runbooks that should be moved into dedicated skills.
- **Redact (Security Risk):** Any secrets, tokens, or private credentials.

### Step 3: Propose Changes with Diffs
- Present proposed modifications clearly to the user with a before/after comparison.
- Explain the rationale for pruned, modified, or relocated rules.

### Step 4: Safe Application & Verification
- Back up or preserve previous files before applying large-scale refactors.
- Verify that agent instruction files remain clean, well-structured, and compliant with framework standards.


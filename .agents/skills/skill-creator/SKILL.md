---
name: skill-creator
description: Create new skills, modify and improve existing skills, and measure skill performance. Use when users want to create a skill from scratch, edit or optimize an existing skill, write runbooks, package agent procedures, or optimize skill triggers and descriptions.
---

# Skill Creator

A meta-skill for designing, authoring, testing, and refining modular AI agent skills. Skills teach coding assistants specialized workflows, operational runbooks, domain knowledge, and tool integrations using the Agent Skills standard.

---

## 1. Anatomy of an Agent Skill

Every skill resides in its own directory within a customization root (e.g. `.agents/skills/<skill-name>/`):

```text
skills/<skill-name>/
├── SKILL.md            # Required: Main instruction file with YAML frontmatter
├── scripts/            # Optional: Executable automation or helper scripts
├── references/         # Optional: Detailed manuals, schemas, or reference docs
└── examples/           # Optional: Reference implementations and code samples
```

### Main Instruction File (`SKILL.md`)
Must begin with a YAML frontmatter block containing `name` and `description`:

```markdown
---
name: kebab-cased-name
description: Clear, third-person explanation of WHAT the skill does and WHEN to activate it. Include specific triggering keywords and use cases.
---

# Skill Title

Procedural instructions, guidelines, workflows, and edge cases.
```

---

## 2. Progressive Disclosure

Skills use a 3-tier progressive disclosure model to minimize token consumption:
1. **Tier 1 (Catalog Metadata):** Only `name` and `description` from the YAML frontmatter are injected into the agent's initial prompt. The agent uses this description to decide when to activate the skill.
2. **Tier 2 (`SKILL.md` Body):** Loaded into context only when the agent or user activates the skill. Keep instructions high-signal and procedure-oriented.
3. **Tier 3 (Supporting Files):** Detailed manuals in `references/`, helper scripts in `scripts/`, or code in `examples/`. The agent reads these only when specifically needed for a task.

---

## 3. Skill Authoring Process

### Step 1: Scope & Intent
- Identify the recurring workflow or domain expertise to package.
- Define the exact trigger condition: What prompts, file extensions, or error patterns should trigger this skill?
- Clarify inputs, tools, intermediate steps, and expected outputs.

### Step 2: Author Frontmatter
- **`name`:** Lowercase, kebab-cased string matching the folder name (e.g. `docker-deployment`).
- **`description`:** High-precision trigger definition. State what the skill accomplishes and explicitly list scenarios/phrases that require it.

### Step 3: Write Clear, Actionable Procedures
- Structure with numbered steps, decision trees, and concrete commands.
- Include verification criteria for each milestone (how does the agent know step N succeeded?).
- Document common failure modes, red flags, and anti-patterns to avoid.

### Step 4: Add Supporting Scripts and References
- Put complex or brittle command chains into scripts in `scripts/`.
- Put extensive API specs, schemas, or large documentation in `references/`.
- Link them using relative markdown paths from `SKILL.md`.

---

## 4. Quality Checklist

Before finalizing a skill, verify:
- [ ] Folder name matches the `name` in `SKILL.md` YAML frontmatter.
- [ ] Description includes both capabilities ("what") and triggering contexts ("when").
- [ ] Instructions do not repeat general programming basics the model already knows.
- [ ] Verification steps are explicitly defined to confirm successful execution.
- [ ] Relative paths to scripts and references are valid and documented.


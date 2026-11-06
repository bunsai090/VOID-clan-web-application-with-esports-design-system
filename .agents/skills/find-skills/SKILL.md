---
name: find-skills
description: Helps users discover, evaluate, and install agent skills when they ask questions like "how do I do X", "find a skill for X", "is there a skill that can...", or express interest in extending capabilities. Use when the user is looking for functionality that might exist as an installable skill.
---

# Find Skills

A meta-skill for discovering, evaluating, and installing modular Agent Skills from the open ecosystem (`skills.sh`, GitHub repositories, and package registries).

---

## 1. When to Use

Activate this skill when:
- The user asks how to perform a task that requires specialized domain knowledge or tool runbooks (`"How do I do X?"`).
- The user explicitly asks for skills (`"Find a skill for Tailwind v4"`, `"Is there a skill for AWS ECS deployments?"`).
- The user wants to expand the agent's capabilities or configure project-specific runbooks.
- A missing tool or procedural workflow could be fulfilled by an existing community skill.

---

## 2. Discovery & Search Workflow

### Step 1: Understand User Needs
- Identify the core capability, framework, tool, or process the user is asking about.
- Determine whether a skill already exists locally in `.agents/skills/` or global configs before searching externally.

### Step 2: Search Registries & Repositories
- Query official and community skill registries:
  - **Skills CLI:** Search via the command line:
    ```bash
    npx skills find <keyword>
    ```
  - **Public Registries:** Search `skills.sh`, `github.com/anthropics/skills`, `github.com/vercel-labs/skills`, and community catalogs.
- Look for skills with:
  - High adoption and community stars.
  - Clear, concise `SKILL.md` frontmatter and structured instructions.
  - Active maintenance matching current library versions.

### Step 3: Present Recommendations
Provide a curated recommendation to the user:
- **Skill Name & Source:** Repository URL and package name.
- **Capabilities:** 2–3 sentences summarizing what procedures the skill adds.
- **Installation Command:** Clear instructions for how to add it.

---

## 3. Installation Methods

### Method A: Skills CLI (`npx skills`)
Install directly using the universal Skills CLI into the project:
```bash
# Add a skill from a repository
npx skills add <repository-url-or-shorthand> --skill <skill-name>

# Example:
npx skills add https://github.com/anthropics/skills --skill frontend-design
```

### Method B: Manual File Installation
For environments where CLI execution is sandboxed or manual inspection is preferred:
1. Create the skill directory under `.agents/skills/<skill-name>/`.
2. Fetch or author the `SKILL.md` file with valid YAML frontmatter (`name` and `description`).
3. Add supporting scripts or references to `scripts/` or `references/` if required.

---

## 4. Managing Installed Skills

- **List installed skills:** `npx skills list` or inspect the `.agents/skills/` directory.
- **Update skills:** `npx skills update` to pull the latest upstream revisions.
- **Remove a skill:** `npx skills remove <skill-name>` or remove its directory from `.agents/skills/`.


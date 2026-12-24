---
name: ai-context-handoff
description: Use when transferring Flavoriz work between AI tools or updating the repository-owned project context and current task handoff.
---
# Maintain portable AI context

## Source files

- `AI_CONTEXT.md` stores verified, durable facts about the project.
- `ai/HANDOFF.md` stores only the latest task's current status and next action.
- `AGENTS.md` stores instructions that should apply to every coding agent.

## Handoff procedure

1. Read all three files before starting a handoff.
2. Summarize the task, current result/status, changed files, checks actually run, confirmed decisions, unanswered questions, and next step in `ai/HANDOFF.md`.
3. Update `AI_CONTEXT.md` only when a confirmed fact is durable and useful across future tasks. Do not add a one-off assumption as project truth.
4. Never store secrets, API keys, personal information, or a full private conversation.
5. Tell the receiving AI which files to read. If it cannot access this repository, the user must provide the relevant Markdown files manually; do not claim cross-provider chat histories are automatically synchronized.

Updating these context documents is not a source-code change. If a requested update also modifies application behavior, follow `ask-before-code` before touching source files.
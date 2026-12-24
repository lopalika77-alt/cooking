---
name: frontend-feature
description: Use to implement or modify Flavoriz website features in its existing HTML, CSS, and JavaScript while preserving its responsive visual design.
---
# Implement a frontend feature

1. Read `AGENTS.md`, `AI_CONTEXT.md`, `ai/HANDOFF.md`, and the relevant portions of `index.html`, `styles.css`, and `script.js`.
2. Before editing any source code, follow `ask-before-code`: explain the intended result and scope, ask a concrete clarification or confirmation question, and wait for the user's answer.
3. Use the existing vanilla HTML/CSS/JavaScript patterns. Do not introduce a framework, build system, backend, persistent storage, dependencies, or third-party integration unless separately agreed.
4. Keep markup semantic; make interactive controls keyboard-accessible and provide meaningful accessible names and state.
5. Preserve the established warm palette, typography, spacing, imagery, and behavior unless the user approved a change to them. Test narrow and wide layouts when relevant.
6. Make only the approved changes. If another decision or scope expansion becomes necessary, stop and ask before making additional code changes.
7. Run a focused relevant check when available. Report exactly what was checked, what changed, and any limitation.
8. Update `ai/HANDOFF.md` with the task outcome, changed files, checks actually run, and unresolved questions.
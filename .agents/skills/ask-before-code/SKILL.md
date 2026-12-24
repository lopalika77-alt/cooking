---
name: ask-before-code
description: Use before any source-code change in Flavoriz to inspect the task, ask a concrete clarification or scope-confirmation question, and wait for the user's answer before editing.
---
# Ask before code

## Procedure

1. Read `AGENTS.md`, `AI_CONTEXT.md`, `ai/HANDOFF.md`, and the relevant source files without editing them.
2. Briefly state the intended outcome and the files that would need changes.
3. Ask the user at least one concrete question about behavior, visual design, boundaries, or acceptance criteria. When the request appears fully specified, ask a confirmation question about the proposed scope instead.
4. Stop and wait for an explicit answer. Do not edit source code before the answer. Silence, the original task statement, or an answer to a different question is not approval.
5. Make only the confirmed changes. If a new decision or expanded scope arises, stop and ask again before further edits.

This procedure applies before every separate set of changes to HTML, CSS, JavaScript, or other files that affect program behavior, including small fixes. It does not prevent read-only analysis. It is not a requirement to ask before non-code documentation updates unless the user asks for that too.

## Example

> Я планирую добавить сортировку карточек рецептов в `script.js` и кнопку выбора порядка в `index.html`. Нужно ли запоминать выбранный порядок после перезагрузки страницы?

Wait for the user's response before editing either file.
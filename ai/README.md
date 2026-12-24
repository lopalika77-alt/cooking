# ИИ-агенты и навыки Flavoriz

## Источники и выбор форматов

Перед настройкой изучены открытые репозитории с готовыми агентами и навыками:

- [github/awesome-copilot](https://github.com/github/awesome-copilot) — каталог ролей, навыков и инструкций; используется как справочник по структуре, не как набор переносимых конфигов.
- [anthropics/skills](https://github.com/anthropics/skills) и [спецификация Agent Skills](https://agentskills.io/specification) — пример и открытый формат навыка `SKILL.md` с YAML frontmatter.
- [VoltAgent/awesome-claude-code-subagents](https://github.com/VoltAgent/awesome-claude-code-subagents) — готовые роли для Claude; найденный frontend-профиль рассчитан на React/Vue/Angular и не подходит этому vanilla-проекту без адаптации.
- [deepseek-ai/awesome-deepseek-agent](https://github.com/deepseek-ai/awesome-deepseek-agent) — справочник интеграций модели DeepSeek с разными агентскими клиентами; модель сама не задаёт формат файлов агента.

Ролевые промпты Flavoriz написаны под текущий HTML/CSS/JS-проект: чужие профили агентов целиком не копировались. Сторонние навыки, добавленные позднее, хранятся отдельно с исходными лицензиями и атрибуцией в `ai/skills/third-party/`.

## Источник истины

- `AGENTS.md` — общие правила работы агентов, в том числе обязательный вопрос перед каждым отдельным набором правок исходного кода.
- `AI_CONTEXT.md` — устойчивый контекст Flavoriz.
- `ai/HANDOFF.md` — короткий статус между задачами и разными ИИ.
- `ai/agents/*.md` — переносимые канонические промпты ролей.
- `.agents/skills/*/SKILL.md` — навыки в формате Agent Skills для Codex и совместимых клиентов.
- `.claude/skills/*/SKILL.md` — копии навыков для автообнаружения Claude Code.
- `.junie/skills/*/SKILL.md` — native-копии навыков для Junie. При изменении навыка синхронизируй все три каталога.
- `ai/skills/third-party/` — отдельно хранящиеся сторонние upstream skills и лицензии; они не подключены автоматически.

## Роли

1. `requirements-planner` — исследует задачу без правок и выясняет требования.
2. `frontend-implementer` — работает с интерфейсом только после обязательного вопроса и ответа пользователя.
3. `interface-reviewer` — проверяет HTML/CSS/JS, доступность, адаптивность и поведение без самостоятельных изменений.
4. `context-curator` — ведёт проектный контекст и handoff, не меняя исходный код.

Канонические описания находятся в `ai/agents/`. Для ролей созданы native-профили Claude Code и Codex. Junie использует проектный `AGENTS.md` и native skills; отдельный совместимый формат custom subagents в проверенных материалах не подтверждён, поэтому для него выбирай роль, явно передав соответствующий канонический файл.

## Происхождение ролей и навыков

- Для Flavoriz созданы четыре роли из `ai/agents/` и четыре собственных навыка: `ask-before-code`, `frontend-feature`, `interface-review`, `ai-context-handoff`. Их платформенные копии и профили описаны выше; это не заимствованные upstream-роли.
- Сторонние материалы отделены в `ai/skills/third-party/`, где для каждого набора указаны исходный репозиторий, ревизия, лицензия и ограничения. Это справочные копии, не проходившие полной построчной проверки; изучай конкретный файл перед применением, и не позволяй ему отменять `AGENTS.md` или согласованный объём задачи.
- `cooklang/cooklang-skills` добавлен полным набором из 14 навыков и лицензией MIT. Они рассчитаны на `.cook`/`.menu` и Cook MCP Server; пока Flavoriz этого не использует, не применяй их к обычным HTML-рецептам и не устанавливай сервер автоматически.
- Из `GoogleChrome/modern-web-guidance` добавлены skill и его руководства по веб-платформе с лицензией Apache-2.0. Upstream-процедура опирается на CLI/сеть и пакет требует Node.js 22+; это не добавляет Node.js или CLI в стек Flavoriz и не означает разрешение запускать их для каждой задачи.
- Долгосрочная цель Flavoriz — большой русскоязычный кулинарный портал. Конкретные функции и инфраструктура из этого намерения не следуют и требуют отдельного уточнения.

## Подключение по платформам

| Платформа | Файлы проекта | Как использовать |
| --- | --- | --- |
| Codex | `AGENTS.md`, `.codex/agents/*.toml`, `.agents/skills/*/SKILL.md` | Общие инструкции и навыки загружаются из проекта; профиль роли выбирается как subagent. Subagents наследуют режим доступа родительской сессии: для планировщика и проверяющего выбирай read-only permissions. |
| Claude Code | `CLAUDE.md`, `.claude/agents/*.md`, `.claude/skills/*/SKILL.md` | `CLAUDE.md` подключает общие файлы, роли и навыки доступны из проекта. |
| Junie | `AGENTS.md`, `.agents/skills/*/SKILL.md`, `.junie/skills/*/SKILL.md` | Junie CLI читает корневой `AGENTS.md` и поддерживает навыки в обоих указанных каталогах; профиль роли из `ai/agents/` передавай явно. `.junie/guidelines.md` — legacy-формат. |
| CodeGPT | Канонические роли `ai/agents/*.md` | Создай агента в CodeGPT Studio, вставь текст соответствующей роли в поле instructions и добавь актуальные `AGENTS.md`, `AI_CONTEXT.md`, `ai/HANDOFF.md` в Agent Knowledge. Обновления контекста в Studio не синхронизируются сами с репозиторием. |
| DeepSeek Flash | Те же канонические роли и файлы контекста | DeepSeek Flash — модель, а не формат агента. Выбери совместимый клиент; если он не читает файлы проекта, передай ему профиль роли и контекст вручную. |
| Ollama | Те же канонические роли и файлы контекста | Ollama — рантайм модели. Вставь профиль роли в систему/инструкции используемого клиента; `Modelfile` с `SYSTEM` потребовал бы конкретный `FROM`, поэтому здесь намеренно не задан. |

Поддержка файлов зависит от конкретного клиента, версии и режима запуска. Не обещай, что модель сама увидит репозиторий: для CodeGPT, DeepSeek и Ollama может понадобиться загрузить или вставить контекст вручную.

Профили ролей задают поведение инструкциями, но не всегда ограничивают доступ к инструментам. В частности, Codex subagents наследуют разрешения родительской сессии; инструкции «только чтение» сами по себе не являются технической блокировкой.

## Перенос контекста между ИИ

Единого переносимого способа синхронизировать приватную историю чата разных провайдеров нет. В этом проекте общими являются только файлы репозитория: `AI_CONTEXT.md` для устойчивых фактов и `ai/HANDOFF.md` для текущего статуса. Чтобы сменить модель или клиент, открой репозиторий в новом инструменте либо передай туда актуальные файлы. Никакой внешний сервис, учётная запись или MCP для этого не требуется.

## Документация платформ

- [Codex project customization](https://developers.openai.com/codex/customization/overview), [subagents](https://developers.openai.com/codex/agent-configuration/subagents), [skills](https://developers.openai.com/codex/build-skills)
- [Claude Code skills](https://code.claude.com/docs/en/skills), [subagents](https://docs.anthropic.com/en/docs/claude-code/sub-agents)
- [Junie guidelines](https://junie.jetbrains.com/docs/guidelines-and-memory.html), [skills](https://junie.jetbrains.com/docs/agent-skills.html)
- [CodeGPT AI Agents](https://developers.codegpt.co/ai-agents)
- [Ollama Modelfile](https://docs.ollama.com/modelfile)
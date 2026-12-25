# Контекст проекта Flavoriz

Этот файл — переносимая, принадлежащая проекту сводка для разных ИИ. Используй его как источник устойчивых фактов о проекте, а не как замену текущему запросу пользователя.

## Назначение

Flavoriz — русскоязычный веб-портал о домашней кухне: рецепты, вдохновение и истории о еде. Сейчас в репозитории два слоя:

- **legacy-прототип** в корне (`index.html`, `styles.css`, `script.js`) — оставлен как визуальный референс.
- **новое приложение** — монорепо `frontend/` (React + Vite + TypeScript) и `backend/` (NestJS, read-only API).

## Долгосрочное направление

Стратегическая цель — развить Flavoriz в большой русскоязычный кулинарный веб-портал. Это направление не утверждает конкретный перечень страниц, функций, технологий или серверных возможностей: уточняй их отдельно по мере постановки задач и не реализуй по одному только этому общему намерению.

## Технологии и структура

- `frontend/` — React 18 + Vite 6 + TypeScript (strict). Компоненты: `App`, `Sidebar`, `RecipeCard`, `RecipeModal`, `FavoritesDrawer`, `MenuBuilderDrawer`, `Modal`. Данные fallback — `src/data/seed.ts`, API-клиент — `src/api.ts`.
- `backend/` — NestJS 11 (CommonJS), данные рецептов в `src/data/recipes.ts` и `src/data/cuisines.ts` (без БД). Контроллер `/api`: `recipes`, `recipes/:id`, `cuisines`, `categories`, `health`.
- `backend/api/index.js` — serverless-вход NestJS для Vercel (CommonJS: подключает собранный `dist/app.module`, экспортирует Express-handler; `api/index.ts` удалён). `backend/vercel.json`: `functions.api/index.js` с `includeFiles: dist/**` (без поля `runtime` — Vercel требует версию в runtime, иначе ошибка `invalid_function_runtime`; Node-рантайм определяется автоматически), rewrite `/(.*)` → `/api/index.js`. `backend/public/.gitkeep` — пустой статический output, чтобы Vercel не падал с `STATIC_BUILD_NO_OUT_DIR`. Прямая зависимость `express` из `backend/package.json` удалена (конфликт express 4 с express 5 внутри `@nestjs/platform-express`). `frontend/vercel.json` — rewrite `/api/*` на production-домен backend `https://cooking-backend-dstf.vercel.app/api/:path*` + SPA-fallback. Бэкенд задеплоен и проверен на Vercel (production: `https://cooking-backend-dstf.vercel.app`): `/api/recipes` → 13, `/api/cuisines` → 8, `/api/recipes/tiramisu` → 200.
- CI/CD — `.github/workflows/ci.yml` (typecheck+build обоих пакетов) и `deploy.yml` (автодеплой обоих проектов на Vercel после push в `main`).
- **Как именно идёт автодеплой сейчас:** Vercel следит за репозиторием через собственную GitHub-интеграцию и сам пересобирает/деплоит оба проекта после каждого push в `main`. Workflow GitHub Actions `Deploy to Vercel` настроен, но пока в `queued`/падает, т.к. не добавлены 4 секрета (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_FRONTEND`, `VERCEL_PROJECT_ID_BACKEND`). CI-workflow при этом зелёный. Подробности — `DEPLOY_VERCEL.md`.
- `DEPLOY_VERCEL.md` — пошаговый гайд по настройке Vercel и GitHub Secrets.
- GitHub-репозиторий: `https://github.com/lopalika77-alt/cooking.git`, ветка `main`. Git инициализирован локально, remote `origin` настроен, коммиты запушены.
- CI проходит (.github/workflows/ci.yml). Автодеплой (.github/workflows/deploy.yml) настроен, но требует 4 секрета в GitHub → Settings → Secrets → Actions: `VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_FRONTEND`, `VERCEL_PROJECT_ID_BACKEND`, и 2 проекта на Vercel (Root Directory `frontend` и `backend`, папки одного монорепо). Пока секретов нет — джоб деплоя падает на шаге `vercel pull`.
- Часть фотографий и шрифтов загружается с внешних сайтов (Unsplash, Google Fonts).
- Production-домены Vercel: фронт `https://cooking-frontend-gules.vercel.app`, бэкенд `https://cooking-backend-dstf.vercel.app` (API проксируется через `/api/*` в `frontend/vercel.json`).

## Известное поведение

- Левый сайдбар: кухни мира с количеством блюд; отдельная выделенная карточка-коллекция «Десерты».
- Карточки рецептов показывают КБЖУ на порцию (ккал, белки, жиры, углеводы).
- Модалка рецепта: подробное описание, КБЖУ, ингредиенты с чекбоксами, пошаговые инструкции и **калькулятор порций** (пересчёт количества ингредиентов).
- Поиск, фильтр по категориям, ползунок максимальной калорийности, **избранное** (localStorage) и **конструктор меню на день** (слоты приёмов пищи + суммарное КБЖУ, localStorage).
- API — read-only; данные в seed-файлах. Если API недоступен, фронт показывает fallback из `seed.ts`.
- Серверная авторизация, запись в БД, реальная отправка email и серверное хранение избранного/меню не реализованы.

## Визуальные ориентиры

- Название: Flavoriz; основной язык интерфейса — русский.
- Стиль — тёплая светлая палитра, кремовый фон, оранжевые акценты, выразительные фотографии блюд, адаптивная раскладка. Десертный блок выделен тёмно-сливовым градиентом.
- Перед визуальным изменением сверяйся с текущими файлами и запросом пользователя; не заменяй существующий дизайн шаблонным оформлением.
- Сохраняй семантическую разметку, доступные подписи контролов, клавиатурную навигацию (Escape закрывает модалки) и читабельность на узких экранах.

## Ограничения и неизвестное

- Сервер, база данных, реальная отправка email, авторизация не реализованы.
- В `ai/skills/third-party/` находятся сторонние навыки-справочники с upstream-лицензиями; это не подтверждает наличие связанных MCP-серверов, CLI или зависимостей.
- Если требования затрагивают backend, аккаунты, хранение персональных данных или новую инфраструктуру, сначала выясни у пользователя ожидаемый вариант. Не придумывай его.
- Все технические детали, не перечисленные здесь, проверяй в актуальном коде, а не выводи из предположений.

## Передача между ИИ

Перед задачей прочитай `ai/HANDOFF.md`. После задачи обнови там краткий статус по правилам навыка `ai-context-handoff`. При переносе в инструмент без доступа к репозиторию пользователь должен передать ему этот файл и `ai/HANDOFF.md` вручную.

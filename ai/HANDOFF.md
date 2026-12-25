# Передача текущего контекста

Этот файл — краткий изменяемый статус задачи, а не архив переписки. Обновляй его по завершении работы или при передаче незаконченной задачи другому ИИ. Не записывай секреты, ключи, email пользователей и прочие личные данные.

## Текущая задача

Превратить статический прототип Flavoriz в полноценное приложение: TypeScript + React + Vite (FE) и NestJS (BE) в монорепо, с сайдбаром кухонь, выделенным разделом десертов, КБЖУ, подробными рецептами, конструктором меню, калькулятором порций и автодеплоем на Vercel через GitHub Actions.

## Последний результат

Создано монорепо:

- `frontend/` — React 18 + Vite 6 + TS: сайдбар кухонь, сливовый блок «Десерты», карточки с КБЖУ, модалка рецепта (ингредиенты с чекбоксами, шаги, калькулятор порций), поиск, фильтры категорий, ползунок калорийности, избранное и конструктор меню на localStorage, fallback-данные при недоступном API.
- `backend/` — NestJS 11 read-only API (`/api/recipes`, `/api/recipes/:id`, `/api/cuisines`, `/api/categories`, `/api/health`), 13 рецептов в seed-файлах (8 кухонь, 4 десерта), serverless-вход для Vercel.
- `.github/workflows/ci.yml` и `deploy.yml` — проверка сборки и автодеплой фронта и бэка на Vercel после push в `main`.
- `DEPLOY_VERCEL.md` — гайд по настройке проектов Vercel, rewrite API и секретов.
- Legacy `index.html`, `styles.css`, `script.js` оставлены как визуальный референс.

## Затронутые файлы

`frontend/**` (package.json, tsconfig.json, vite.config.ts, index.html, vercel.json, .env.example, src/**), `backend/**` (package.json, tsconfig.json, nest-cli.json, vercel.json, api/index.js, public/.gitkeep, src/**), `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `.gitignore`, `DEPLOY_VERCEL.md`, `AI_CONTEXT.md`, `ai/HANDOFF.md`.

## Проверки

- `npm --prefix frontend run typecheck` — успешно.
- `npm --prefix frontend run build` — успешно (Vite).
- `npm --prefix backend run typecheck` и `npm --prefix backend run build` — успешно (NestJS).
- Логика RecipesService проверена скриптом: 13 рецептов, 4 десерта, фильтры по кухне/поиску/калориям работают.
- Превью фронтенда проверено в headless-браузере: сайдбар кухонь, десерты (4 карточки), модалка рецепта (4 КБЖУ, 6 ингредиентов, 4 шага), калькулятор порций (300 г → 400 г), избранное, конструктор меню (5 слотов). API-запросы на preview возвращали 500 (нет прокси/бэкенда) — сработал fallback.
- После фикса backend-хендлера (`api/index.js`) локально проверено: HTTP 200, `/api/recipes` → 13 рецептов, `/api/cuisines` → 8 кухонь, `/api/recipes/tiramisu` → servings 6; `typecheck` и `build` бэкенда проходят.

## Принятые решения и открытые вопросы

- Стек согласован: React + Vite + TS, NestJS, монорепо.
- БД не добавлялась: данные в seed-файлах, API read-only (бесплатно и без инфраструктуры).
- Избранное и меню хранятся в localStorage; серверного хранения нет.
- Код запушен в https://github.com/lopalika77-alt/cooking.git (ветка `main`, коммиты `a46f44d`, `d55e9c2`, `d16138f`, `9363dba`, `b7ed6a5` и далее).
- GitHub Actions: CI (`.github/workflows/ci.yml`) проходит успешно на каждом push; Deploy to Vercel запускается на каждый push в `main`, но остаётся в `queued`/падает на шаге «Pull Vercel environment», потому что Vercel-секреты ещё не добавлены. После добавления секретов автодеплой фронта и бэка пойдёт сам после каждого коммита — ручной правки workflow не требуется.
- **Автодеплой после каждого коммита работает через Vercel-интеграцию** (Vercel сам пересобирает оба проекта на каждый push в `main`), а не через GitHub Actions: workflow `Deploy to Vercel` пока в `queued`/падает, т.к. секреты не добавлены. CI в GitHub Actions зелёный. Оба пути одновременно избыточны — пользователю предложено выбрать один (отключить deploy-джоб в Actions или оставить оба после добавления секретов).
- Vercel: у пользователя аккаунт через GitHub бесплатный; проекты нужно создать вручную на vercel.com (Add New… → Project → репозиторий → Root Directory `frontend`, затем `backend`), не меняя Application Preset (Vite/Other) и не заполняя Environment Variables.
- Нужно добавить 4 секрета (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_FRONTEND`, `VERCEL_PROJECT_ID_BACKEND`) — подробности в `DEPLOY_VERCEL.md`.
- Backend задеплоен на Vercel (production `https://cooking-backend-dstf.vercel.app`), фронт — на `https://cooking-frontend-gules.vercel.app` (Vercel-деплой по `febd353`). `frontend/vercel.json` проксирует `/api/*` на production-домен backend. Проверено end-to-end: фронт открывается, `/api/recipes` на фронте отдаёт JSON 13 рецептов с `cuisineName` (ходит в живой NestJS API, не fallback). Bэкенд: `/api/recipes` → 13, `/api/cuisines` → 8, `/api/recipes/tiramisu` → 200.
- Исправлен деплой бэкенда на Vercel (ошибка `STATIC_BUILD_NO_OUT_DIR`): `backend/api/index.js` (CommonJS-хендлер вместо TS — Vercel esbuild не эмитит декоратор-метаданные NestJS; подключает собранный `dist/app.module`), `backend/vercel.json` (`functions.api/index.js` с `includeFiles: dist/**`, rewrite на `/api/index.js`), `backend/public/.gitkeep` (пустой статический output), удалена прямая зависимость `express` из `backend/package.json` (конфликт express 4 с express 5 внутри `@nestjs/platform-express`; используется вложенный express 5 через `require.resolve`).
- Ошибка `invalid_function_runtime` (Vercel требует версию в runtime) исправлена коммитом `546192e`: из `backend/vercel.json` убрано поле `runtime` из `functions.api/index.js` — Node-рантайм Vercel определяет автоматически.

## Следующий шаг

Проект уже развёрнут и работает end-to-end; обязательных шагов не осталось. Опционально — выбрать один из путей автодеплоя:

1. Оставить как сейчас: Vercel-интеграция деплоит на каждый push, а в GitHub Actions отключить/убрать deploy-джоб (оставить только CI).
2. Либо добавить 4 секрета (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_FRONTEND`, `VERCEL_PROJECT_ID_BACKEND`) в GitHub → Settings → Secrets and variables → Actions, чтобы заработал Deploy workflow из GitHub Actions.

Идеи для дальнейшего развития (не делаться без согласования): больше рецептов, БД (Vercel KV/Neon), отдельная страница рецепта, расширение конструктора меню.

Для будущих правок кода сначала задать уточняющий вопрос и дождаться ответа пользователя.

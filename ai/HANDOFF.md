# Передача текущего контекста

Этот файл — краткий изменяемый статус задачи, а не архив переписки. Обновляй его по завершении работы или при передаче незаконченной задачи другому ИИ. Не записывай секреты, ключи, email пользователей и прочие личные данные.

## Текущая задача

Исправить GitHub Actions deploy workflow на Vercel: команды запускаются из корня репозитория, а корневые папки `frontend` и `backend` берутся из настроек соответствующих Vercel-проектов.

## Последний результат

В `.github/workflows/deploy.yml` удалены `defaults.run.working-directory` для обоих deploy-заданий, чтобы не складывать рабочую папку GitHub Actions с Root Directory проекта Vercel. Настройки проектов Vercel не менялись. Удалённый запуск workflow и production-деплой ещё не проверены.

Создано монорепо:

- `frontend/` — React 18 + Vite 6 + TS: сайдбар кухонь, сливовый блок «Десерты», карточки с КБЖУ, модалка рецепта (ингредиенты с чекбоксами, шаги, калькулятор порций), поиск, фильтры категорий, ползунок калорийности, избранное и конструктор меню на localStorage, fallback-данные при недоступном API.
- `backend/` — NestJS 11 read-only API (`/api/recipes`, `/api/recipes/:id`, `/api/cuisines`, `/api/categories`, `/api/health`), 13 рецептов в seed-файлах (8 кухонь, 4 десерта), serverless-вход для Vercel.
- `.github/workflows/ci.yml` и `deploy.yml` — проверка сборки и автодеплой фронта и бэка на Vercel после push в `main`.
- `DEPLOY_VERCEL.md` — гайд по настройке проектов Vercel, rewrite API и секретов.
- Legacy `index.html`, `styles.css`, `script.js` оставлены как визуальный референс.

## Затронутые файлы

В этой задаче: `.github/workflows/deploy.yml`, `ai/HANDOFF.md`.

## Проверки

- `npm --prefix frontend run typecheck` — успешно.
- `npm --prefix frontend run build` — успешно (Vite).
- `npm --prefix backend run typecheck` и `npm --prefix backend run build` — успешно (NestJS).
- Логика RecipesService проверена скриптом: 13 рецептов, 4 десерта, фильтры по кухне/поиску/калориям работают.
- Превью фронтенда проверено в headless-браузере: сайдбар кухонь, десерты (4 карточки), модалка рецепта (4 КБЖУ, 6 ингредиентов, 4 шага), калькулятор порций (300 г → 400 г), избранное, конструктор меню (5 слотов). API-запросы на preview возвращали 500 (нет прокси/бэкенда) — сработал fallback.
- После фикса backend-хендлера (`api/index.js`) локально проверено: HTTP 200, `/api/recipes` → 13 рецептов, `/api/cuisines` → 8 кухонь, `/api/recipes/tiramisu` → servings 6; `typecheck` и `build` бэкенда проходят.
- `git diff --check` — без ошибок; Git показал только предупреждения о LF/CRLF. Workflow просмотрен, `actionlint` и Python YAML-парсер в окружении отсутствуют. Удалённый запуск GitHub Actions и production-деплой ещё не проверены.

## Принятые решения и открытые вопросы

- Стек согласован: React + Vite + TS, NestJS, монорепо.
- БД не добавлялась: данные в seed-файлах, API read-only (бесплатно и без инфраструктуры).
- Избранное и меню хранятся в localStorage; серверного хранения нет.
- Код запушен в https://github.com/lopalika77-alt/cooking.git (ветка `main`, коммиты `a46f44d`, `d55e9c2`, `d16138f`, `9363dba`, `b7ed6a5` и далее).
- GitHub Actions CI (`.github/workflows/ci.yml`) проверяет типы и сборки. Пользователь сообщил, что добавил четыре Vercel-секрета в GitHub; их значения не записывать.
- Предыдущий ручной запуск Deploy workflow завершился ошибкой из-за запуска Vercel CLI внутри `frontend`/`backend` при уже заданных Root Directory. В текущей задаче удалены `working-directory`; результат нового запуска ещё неизвестен. Возможна параллельная публикация через собственную Vercel GitHub-интеграцию.
- Vercel: у пользователя аккаунт через GitHub бесплатный; проекты нужно создать вручную на vercel.com (Add New… → Project → репозиторий → Root Directory `frontend`, затем `backend`), не меняя Application Preset (Vite/Other) и не заполняя Environment Variables.
- Backend задеплоен на Vercel (production `https://cooking-backend-dstf.vercel.app`), фронт — на `https://cooking-frontend-gules.vercel.app` (Vercel-деплой по `febd353`). `frontend/vercel.json` проксирует `/api/*` на production-домен backend. Проверено end-to-end: фронт открывается, `/api/recipes` на фронте отдаёт JSON 13 рецептов с `cuisineName` (ходит в живой NestJS API, не fallback). Bэкенд: `/api/recipes` → 13, `/api/cuisines` → 8, `/api/recipes/tiramisu` → 200.
- Исправлен деплой бэкенда на Vercel (ошибка `STATIC_BUILD_NO_OUT_DIR`): `backend/api/index.js` (CommonJS-хендлер вместо TS — Vercel esbuild не эмитит декоратор-метаданные NestJS; подключает собранный `dist/app.module`), `backend/vercel.json` (`functions.api/index.js` с `includeFiles: dist/**`, rewrite на `/api/index.js`), `backend/public/.gitkeep` (пустой статический output), удалена прямая зависимость `express` из `backend/package.json` (конфликт express 4 с express 5 внутри `@nestjs/platform-express`; используется вложенный express 5 через `require.resolve`).
- Ошибка `invalid_function_runtime` (Vercel требует версию в runtime) исправлена коммитом `546192e`: из `backend/vercel.json` убрано поле `runtime` из `functions.api/index.js` — Node-рантайм Vercel определяет автоматически.

## Следующий шаг

После отправки изменений в `main` проверить в GitHub Actions, что задания `Deploy frontend → Vercel` и `Deploy backend (NestJS) → Vercel` завершились успешно, а новые production-деплои получили статус `Ready`.

Идеи для дальнейшего развития (не делаться без согласования): больше рецептов, БД (Vercel KV/Neon), отдельная страница рецепта, расширение конструктора меню.

Для будущих правок кода сначала задать уточняющий вопрос и дождаться ответа пользователя.

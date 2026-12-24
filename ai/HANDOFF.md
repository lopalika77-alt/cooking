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

`frontend/**` (package.json, tsconfig.json, vite.config.ts, index.html, vercel.json, .env.example, src/**), `backend/**` (package.json, tsconfig.json, nest-cli.json, vercel.json, api/index.ts, src/**), `.github/workflows/ci.yml`, `.github/workflows/deploy.yml`, `.gitignore`, `DEPLOY_VERCEL.md`, `AI_CONTEXT.md`, `ai/HANDOFF.md`.

## Проверки

- `npm --prefix frontend run typecheck` — успешно.
- `npm --prefix frontend run build` — успешно (Vite).
- `npm --prefix backend run typecheck` и `npm --prefix backend run build` — успешно (NestJS).
- Логика RecipesService проверена скриптом: 13 рецептов, 4 десерта, фильтры по кухне/поиску/калориям работают.
- Превью фронтенда проверено в headless-браузере: сайдбар кухонь, десерты (4 карточки), модалка рецепта (4 КБЖУ, 6 ингредиентов, 4 шага), калькулятор порций (300 г → 400 г), избранное, конструктор меню (5 слотов). API-запросы на preview возвращали 500 (нет прокси/бэкенда) — сработал fallback.

## Принятые решения и открытые вопросы

- Стек согласован: React + Vite + TS, NestJS, монорепо.
- БД не добавлялась: данные в seed-файлах, API read-only (бесплатно и без инфраструктуры).
- Избранное и меню хранятся в localStorage; серверного хранения нет.
- Код запушен в https://github.com/lopalika77-alt/cooking.git (ветка `main`, коммиты `a46f44d`, `d55e9c2`, `d16138f` и далее).
- GitHub Actions: CI (`.github/workflows/ci.yml`) проходит успешно на каждом push; Deploy to Vercel запускается на каждый push в `main`, но пока падает на шаге «Pull Vercel environment», потому что Vercel-секреты ещё не добавлены. После добавления секретов автодеплой фронта и бэка пойдёт сам после каждого коммита — ручной правки workflow не требуется.
- Vercel: у пользователя аккаунт через GitHub бесплатный; проекты нужно создать вручную на vercel.com (Add New… → Project → репозиторий → Root Directory `frontend`, затем `backend`), не меняя Application Preset (Vite/Other) и не заполняя Environment Variables.
- Нужно добавить 4 секрета (`VERCEL_TOKEN`, `VERCEL_ORG_ID`, `VERCEL_PROJECT_ID_FRONTEND`, `VERCEL_PROJECT_ID_BACKEND`) — подробности в `DEPLOY_VERCEL.md`.
- Открыто: заменить placeholder-домен backend в `frontend/vercel.json` на реальный после первого деплоя; проверить, что Unsplash-ссылки на изображения валидны.
- Исправлен деплой бэкенда на Vercel (ошибка STATIC_BUILD_NO_OUT_DIR): `backend/api/index.js` (JS вместо TS — Vercel esbuild не эмитит декоратор-метаданные NestJS), `backend/vercel.json` (functions runtime `@vercel/node` + includeFiles `dist/**`, rewrite на `/api/index.js`), `backend/public/.gitkeep` (пустой статический output), убрана прямая зависимость `express` (конфликт express 4 vs express 5 внутри `@nestjs/platform-express` — теперь API работает). Локально проверено: handler возвращает 200, 13 рецептов, 8 кухонь.

## Следующий шаг

Пользователю: создать 2 проекта Vercel (Root Directory `frontend` и `backend`) и добавить секреты в GitHub → Settings → Secrets → Actions по `DEPLOY_VERCEL.md`. После первого деплоя — прописать реальный домен backend в `frontend/vercel.json` и запушить. Для будущих правок кода сначала задать уточняющий вопрос и дождаться ответа пользователя.

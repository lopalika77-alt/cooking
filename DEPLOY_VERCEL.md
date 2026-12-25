# Деплой Flavoriz на Vercel — пошаговый гайд

Схема: один GitHub-репозиторий (монорепо) → два проекта на Vercel (`frontend` и `backend`) → GitHub Actions деплоит оба проекта в production после каждого `push` в `main`.

---

## 1. Что уже лежит в репозитории

| Файл | Назначение |
| --- | --- |
| `frontend/` | React + Vite + TypeScript (сайт) |
| `frontend/vercel.json` | Rewrite `/api/*` → backend + SPA-fallback; отключает Git-деплой Vercel для `main` |
| `backend/` | NestJS API (данные рецептов в `src/data/recipes.ts`) |
| `backend/api/index.js` | Serverless-точка входа NestJS для Vercel |
| `backend/vercel.json` | Все запросы → `/api`; отключает Git-деплой Vercel для `main` |
| `.github/workflows/ci.yml` | Проверка типов и сборка на каждый push/PR |
| `.github/workflows/deploy.yml` | Автодеплой на Vercel после push в `main` |

Настройки `git.deploymentEnabled` в обоих `vercel.json` предотвращают второй production-деплой из GitHub-интеграции Vercel. GitHub Actions продолжает деплой через Vercel CLI; Vercel может создавать preview-деплои для остальных веток.

---

## 2. Код уже в GitHub

Репозиторий: https://github.com/lopalika77-alt/cooking.git (ветка `main`). Ветка уже создана и запушена, workflow-файлы лежат в `.github/workflows/`.

> После изменений: отправь коммит в `main` командой `git push` — запустятся CI и GitHub Actions-деплой обоих проектов на Vercel. Локальный коммит без `push` и `push` в другие ветки не обновляют production.

---

## 3. Подключи Vercel (через сайт, один раз)

1. Зайди на https://vercel.com и войди через GitHub (ты уже это сделала).
2. **Add New… → Project** → выбери свой репозиторий.
3. В настройках импорта укажи:
   - **Root Directory**: `frontend`
   - Framework Preset: **Vite** (определится сам)
   - Build Command: `npm run build`
   - Output Directory: `dist`
4. Нажми **Deploy**. Получишь адрес вида `https://flavoriz-xxx.vercel.app` — это сайт.
5. Запомни **Project ID** этого проекта: **Settings → General → Project ID**.

Повтори для бэкенда:
1. **Add New… → Project** → тот же репозиторий.
2. **Root Directory**: `backend`
3. Framework Preset: **Other**
4. Build Command: оставь пустым (Vercel соберёт функции сам) или `npm run build`
5. **Deploy**. Адрес API будет вида `https://flavoriz-api-xxx.vercel.app`.
6. Запомни **Project ID** бэкенда.

---

## 4. Пропиши адрес API во фронтенде

Открой `frontend/vercel.json` и замени домен в rewrite на реальный адрес backend-проекта:

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://ТВОЙ-BACKEND.vercel.app/api/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

Закоммить изменение.

---

## 5. Секреты для GitHub Actions

В GitHub открой репозиторий → **Settings → Secrets and variables → Actions → New repository secret**. Добавь 4 секрета:

| Имя секрета | Где взять значение |
| --- | --- |
| `VERCEL_TOKEN` | Vercel → аватар → **Account Settings → Tokens → Create Token** (scope: твой аккаунт, срок любой) |
| `VERCEL_ORG_ID` | Vercel → **Settings → General → Team ID** (у личного аккаунта это твой user ID, виден в настройках аккаунта / в URL) |
| `VERCEL_PROJECT_ID_FRONTEND` | Project ID фронтенд-проекта (шаг 3) |
| `VERCEL_PROJECT_ID_BACKEND` | Project ID бэкенд-проекта (шаг 3) |

> Team ID / Org ID также можно увидеть в файле `.vercel/project.json` после локального `vercel link`, или в Vercel → Settings → General.

---

## 6. Проверка автодеплоя

Сделай любой коммит в `main`:

```powershell
git add .
git commit -m "test: trigger deploy"
git push
```

Открой GitHub → вкладка **Actions**:
- workflow **CI** — типы и сборка обоих проектов;
- workflow **Deploy to Vercel** — деплой фронта и бэка.

Через ~1–2 минуты оба проекта обновятся на Vercel.

---

## 7. Локальный запуск (для разработки)

Нужен Node.js 20+.

```powershell
# терминал 1 — backend
cd backend
npm install
npm run start:dev      # http://localhost:3000/api/recipes

# терминал 2 — frontend
cd frontend
npm install
npm run dev            # http://localhost:5173 (проксирует /api на :3000)
```

---

## 8. Частые вопросы

- **Почему два проекта Vercel?** Vercel деплоит один корень на проект. Монорепо с `frontend/` и `backend/` удобно публиковать двумя проектами из одного репозитория.
- **Нужна ли база данных?** Нет: рецепты лежат в `backend/src/data/recipes.ts`. Позже можно подключить Vercel KV/Postgres или Neon (бесплатный тариф).
- **API не отвечает на фронте?** Проверь rewrite в `frontend/vercel.json` и что backend-проект задеплоен.
- **Секреты не попали в код?** Их нет в репозитории — только в GitHub Secrets. Никогда не коммить `.env`.

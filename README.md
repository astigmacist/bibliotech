# KyzylordaHub Library

Современная образовательная платформа KyzylordaHub для молодежи Кызылорды.

Это **не лендинг**. В проекте есть многостраничное приложение, backend API, Prisma schema, PostgreSQL, авторизация, роли, личный кабинет, AI-помощник, цифровая библиотека, Кодинг-зал, VR/AR-зал, события и админ-панель.

## Стек

- Next.js
- TypeScript
- TailwindCSS
- Prisma
- PostgreSQL
- NextAuth
- Framer Motion
- Three.js

## Что реализовано

- Регистрация и вход
- Роли: ученик, преподаватель, админ
- Личный кабинет
- AI-помощник с chat API
- Цифровая библиотека с мок-книгами по разделам
- Режим чтения: главы, AI-конспект, задания, заметки, закладки
- Кодинг-зал с редактором кода и сохранением проектов через API
- VR/AR-зал с Three.js сценой
- События: хакатоны, демо-дни, регистрация
- Админ-панель
- Prisma schema и seed-данные

## Что установить

1. Node.js 20 или новее
2. Git
3. PostgreSQL
4. npm

Проверить:

```bash
node -v
npm -v
git --version
psql --version
```

## Как скачать проект впервые

```bash
git clone https://github.com/astigmacist/bibliotech.git
cd bibliotech
npm install
```

## Как получить новые изменения, если проект уже скачан

```bash
cd bibliotech
git pull origin main
npm install
```

## Настройка базы данных

Создайте файл `.env` на основе примера:

```bash
cp .env.example .env
```

Если PostgreSQL запущен локально под вашим пользователем macOS, пример:

```env
DATABASE_URL="postgresql://YOUR_USERNAME@localhost:5432/anti_gravity_library?schema=public"
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="replace-with-a-secure-secret"
```

Создайте базу:

```bash
createdb anti_gravity_library
```

Примените миграции и заполните мок-данными:

```bash
npm run prisma:migrate
npm run prisma:seed
```

Демо-аккаунты после seed:

- `admin@library.kz` / `password123`
- `student@library.kz` / `password123`

## Как запустить

```bash
npm run dev
```

Открыть:

```text
http://localhost:3000
```

## Проверки

```bash
npm test
npm run build
npx prisma validate
```

## Структура

```text
app/                  страницы и API routes Next.js
app/api/              backend API
app/library/          цифровая библиотека и режим чтения
app/ai-assistant/     AI-помощник
app/coding-room/      Кодинг-зал
app/vr-hall/          Three.js VR/AR зона
app/admin/            админ-панель
lib/                  auth и prisma client
prisma/               schema, migrations, seed
```

## Git workflow для другого разработчика

Перед началом работы:

```bash
git pull origin main
```

После изменений:

```bash
git status
git add .
git commit -m "Описание изменений"
git push origin main
```

# URL Shortener — Backend

REST API для сокращения ссылок с парсингом Open Graph метаданных.

## Стек

- **Node.js** + **Express 5**
- **Prisma 6** + **PostgreSQL**
- **Zod 4** — валидация
- **nanoid** — генерация коротких кодов
- **node-html-parser** — парсинг OG-тегов

## Структура

```
src/
├── dto/
│   └── linkDto.js          # формат ответа API
├── lib/
│   ├── createError.js      # утилита для HTTP-ошибок
│   └── prisma.js           # Prisma client singleton
├── middleware/
│   └── errorHandler.js     # централизованная обработка ошибок
├── repositories/
│   └── linkRepository.js   # работа с БД
├── routes/
│   ├── links.js            # POST /api/links, GET /api/links
│   └── redirect.js         # GET /:code
├── services/
│   ├── linkService.js      # бизнес-логика
│   └── metaService.js      # парсинг OG-тегов
└── index.js                # точка входа
```

## Установка

```bash
cd backend
npm install
```

## Настройка окружения

```bash
cp .env.example .env
```

Заполни `.env`:

```env
DATABASE_URL="postgresql://postgres:password@localhost:5432/url_shortener"
PORT=3001
BASE_URL="http://localhost:3001"
CLIENT_URL="http://localhost:5173"
```

## База данных

Запусти PostgreSQL (например через Docker):

```bash
docker run -d \
  --name url-shortener-db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=password \
  -e POSTGRES_DB=url_shortener \
  -p 5432:5432 \
  postgres:16
```

Выполни миграцию и сгенерируй клиент:

```bash
npx prisma migrate dev --name init
npx prisma generate
```

## Запуск

```bash
# Разработка (с hot-reload)
npm run dev

# Продакшен
npm start
```

## API

### `POST /api/links`

Создать короткую ссылку. Если URL уже существует — вернёт существующую запись.

**Body:**

```json
{ "url": "https://example.com" }
```

**Response `201`:**

```json
{
  "id": "cmm5cb1jb00011qtcxr7q2s64",
  "shortCode": "3-4w6Nj",
  "shortUrl": "http://localhost:3001/3-4w6Nj",
  "originalUrl": "https://example.com",
  "meta": {
    "title": "Example Domain",
    "description": "...",
    "image": "https://example.com/og.png"
  },
  "clicks": 0,
  "createdAt": "2026-02-27T20:23:42.983Z"
}
```

**Response `400`:**

```json
{ "error": "Must be a valid URL" }
```

### `GET /api/links`

Последние 20 созданных ссылок.

### `GET /:code`

Редирект `301` на оригинальный URL. Счётчик кликов инкрементируется автоматически.

**Response `404`:**

```json
{ "error": "Link not found" }
```

### `GET /health`

Проверка состояния сервера.

```json
{ "status": "ok" }
```

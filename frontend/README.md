# URL Shortener — Frontend

React-приложение для сокращения ссылок с предпросмотром Open Graph метаданных.

## Стек

- **React 19** + **Vite 7**
- **CSS Modules** — изолированные стили без лишних зависимостей

## Структура

```
src/
├── api/
│   └── links.js              # запросы к бэкенду
├── components/
│   ├── LinkCard/
│   │   ├── LinkCard.jsx      # карточка с метаданными
│   │   ├── LinkCard.module.css
│   │   └── index.js
│   └── UrlForm/
│       ├── UrlForm.jsx       # форма ввода URL
│       ├── UrlForm.module.css
│       └── index.js
├── hooks/
│   └── useCreateLink.js      # логика запроса и состояние
├── utils/
│   └── isValidUrl.js         # валидация URL
├── App.jsx                   # корневой компонент (презентационный)
├── App.module.css
├── index.css                 # глобальные стили и CSS-переменные
└── main.jsx                  # точка входа
```

## Установка

```bash
cd frontend
npm install
```

## Настройка окружения

```bash
cp .env.example .env
```

В dev-режиме `.env` не нужен — запросы к `/api/*` автоматически проксируются на `http://localhost:3001` через Vite.

Для продакшена заполни `.env`:

```env
VITE_API_URL=https://api.yourdomain.com
```

## Запуск

```bash
# Разработка
npm run dev       # http://localhost:5173

# Сборка
npm run build

# Превью сборки
npm run preview
```

## Функциональность

- Ввод длинного URL с валидацией на клиенте
- Отображение короткой ссылки после сокращения
- Карточка с OG-метаданными — title, description, image
- Копирование короткой ссылки в буфер обмена

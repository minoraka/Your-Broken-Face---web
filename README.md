# Your Broken Face — мерч-магазин (фронтенд)

React 19 + Vite + React Router. Стиль: веб-2007 + Windows 7 Aero.

## Запуск

```bash
npm install
npm run dev          # http://localhost:5173
npm run build        # сборка в dist/
npm run build:single # вся витрина в одном dist-single/index.html
```

## Что внутри

- `src/data/products.js` — товары, категории, промокоды, концерты. Сюда же потом подключается API.
- `src/store/ShopContext.jsx` — корзина, избранное, промокод (хранятся в localStorage).
- `src/components/MerchImage.jsx` — SVG-мокапы вещей с принтами группы. Когда будут фото — замените на `<img>`.
- `src/components/Layout.jsx` — шапка, меню, сайдбар, подвал, панель задач Win7 с меню «Пуск» и уведомлениями.
- `src/pages/` — главная, каталог (фильтры, сортировка, поиск), товар, корзина, оформление, избранное, доставка, 404.

Оформление заказа пока ничего не отправляет: место для запроса к бэкенду отмечено `TODO` в `src/pages/Checkout.jsx`.

Тестовые промокоды: `PARTYHARD` (−10%), `MOSHORDIE` (−15%).

# Лабораторна 9. React + REST API (axios)

Львівська політехніка, ІР-23. Веб-технології та веб-дизайн.
Виконав Гордій Святослав, викладач Іваськів Роман.

Дані більше не лежать у коді: каталог і головна беруть їх із сервера через axios. Фільтри каталогу передаються GET-запитом як параметри URL (`?search=…&size=…&sort=…`). Поки йде запит, показується спінер (`Loader`), а при помилці мережі `ErrorMessage` з кнопкою «Спробувати ще раз». Усі запити зібрано в одному файлі.

## Запуск
Потрібні два термінали.

1. API (без залежностей, порт 3001):
```
npm run server
```
2. React-додаток:
```
npm install
npm start
```
Сайт відкриється на http://localhost:3000. Сервер відповідає з затримкою 600 мс, щоб було видно спінер: `DELAY_MS=0 npm run server` вимикає її.

## Де що
- `src/api/stadiumsApi.js` - усі запити axios
- `src/pages/CatalogPage.jsx` - `useEffect` із залежностями `[filters, attempt]`
- `src/context/StadiumsContext.jsx` - завантаження списку для головної й сторінки стадіону
- `src/components/Loader.jsx`, `ErrorMessage.jsx`
- `server/server.js` - REST API (GET, POST, PUT, DELETE, CORS)

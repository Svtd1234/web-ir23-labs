# Лабораторна 8. React Router і Context

Львівська політехніка, ІР-23. Веб-технології та веб-дизайн.
Виконав Гродій Святослав, викладач Іваськів Роман.

Додано `react-router-dom`: адреси `/`, `/catalog`, `/catalog/:id`, `/create`, сторінка 404. На сторінці стадіону (`/catalog/:id`) є опис, шкала освітлення та кнопки «Попередній» і «Наступний». Список стадіонів винесено в `StadiumsContext`, щоб його бачили всі сторінки, а видалення на головній синхронізується з каталогом.

## Запуск
```
npm install
npm start
```
Сайт відкриється на http://localhost:3000.

## Нове в цій лабі
- `src/App.jsx` - `Routes` і `Route`
- `src/context/StadiumsContext.jsx` - спільний список
- `src/pages/ItemPage.jsx` - сторінка стадіону (`useParams`, `useNavigate`)
- `src/pages/NotFoundPage.jsx`, `CreatePage.jsx`
- у навігації `NavLink` підсвічує активну сторінку

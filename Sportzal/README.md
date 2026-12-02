# Спортзал «Атлант» — підсумковий проєкт (лабораторна 15)

Навчальний багатосторінковий сайт вигаданого спортзалу з Чернівців.
Проєкт об'єднує все, що вивчалось на курсі «Веб-технології та веб-дизайн»: HTML, CSS (Grid/Flexbox/BEM), адаптивність, JavaScript, PHP, Bootstrap та підготовку до публікації.

## Структура файлів

```
final-project/
├── index.html              головна: hero, картки програм, FAQ-акордеон, вкладки, API, лічильник
├── about.html              про зал: вкладені списки, ol type="I", демонстрації CSS
├── schedule.html           розклад групових занять і час занять (макет без aside)
├── location.html           iframe з картою
├── contacts.html           mailto/tel, список визначень <dl>
├── feedback.html           форма запису на пробне (3 fieldset, усі типи полів, JS-валідація)
├── calculator.html         калькулятор + ІМТ + конвертер температур
├── index-bootstrap.html    головна, переверстана на Bootstrap 5 (лаб. 13)
├── 404.html                сторінка помилки
├── process.php             серверна обробка форми
├── css/style.css           основний CSS (BEM, Grid, медіа-запити)
├── css/bootstrap-custom.css  мінімальний власний CSS для Bootstrap-версії
├── js/app.js               банер, «Догори», акордеон, вкладки, валідація, fetch
├── js/calculator.js        калькулятор і конвертер
├── img/                    локальні SVG-зображення
├── favicon.ico, info.txt, robots.txt, sitemap.xml
└── docs/                   BEM-guide.md, REPORT.md (звіт і чеклист)
```

## Використані технології

HTML5 (семантика), CSS3 (Grid, Flexbox, градієнти, transition, @keyframes, медіа-запити, BEM), JavaScript (DOM, події, fetch/async), PHP 7+ (обробка форми), Bootstrap 5.3.3 (через CDN).

## Як запустити

1. **Статичні сторінки:** відкрийте папку у VS Code та запустіть Live Server (або просто відкрийте `index.html`).
2. **Форма та `process.php`:** потрібен PHP-сервер. Скопіюйте папку в `C:/xampp/htdocs/final-project/`, запустіть Apache в XAMPP та відкрийте `http://localhost/final-project/feedback.html`. Подвійним кліком `.php` не працює.
3. **Блок API** і **Bootstrap-версія** потребують інтернету (jsonplaceholder.typicode.com, cdn.jsdelivr.net).

## Що реалізовано у фінальній роботі (лаб. 15)

- FAQ-акордеон: 5 питань, одночасно відкритий лише один (`js/app.js`, `initAccordion`).
- Вкладки «Про нас / Наші переваги / Відгуки / Контакти» (`initTabs`), остання вкладка запам'ятовується.
- JS-валідація форми з текстом помилки під кожним полем без `alert()` (`validateForm`), далі форма відправляється на `process.php`.
- Блок із API через `fetch()`: індикатор «Завантаження...», `try/catch/finally`, дружнє повідомлення про помилку, кнопка «Оновити дані» (із паузою 2 с проти частих кліків).
- Лічильник символів у `textarea`.
- Чеклист готовності та порівняння браузерів — у `docs/REPORT.md`.

## Перед публікацією на GitHub Pages

Замініть `USERNAME` і `REPO-NAME` у `robots.txt` та `sitemap.xml` на свої. Адреса (вул. Головна), телефон і пошта в проєкті вигадані — за потреби змініть їх.

## Розбіжності у браузерах

Заповніть після власного тестування в Chrome і Firefox — розділ 5 у `docs/REPORT.md`.

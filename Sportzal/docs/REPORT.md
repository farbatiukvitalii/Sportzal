# Звіт до підсумкового проєкту

## 1. Тема та використані теги (лаб. 1)

Тема — сайт спортзалу «Атлант» (Чернівці).
Використані теги: `html, head, meta, title, link, body, header, nav, main, aside, section, article, footer, h1–h3, p, br, hr, div, span, ul, ol, li, dl, dt, dd, a, img, table, caption, thead, tbody, tfoot, tr, th, td, form, fieldset, legend, label, input, select, option, textarea, button, iframe, strong, em, small, mark, code`.

## 2. Відповідність вимогам методички

| Лаб. | Де в проєкті |
|---|---|
| 1 | `index.html`: DOCTYPE, `lang="uk"`, `meta`, один `h1`, `h2`/`h3`, `p`, `hr`, `br`, коментарі, favicon |
| 2 | 8 сторінок з однаковим `nav`; `<ol>`, вкладені `<ul>` і `ol type="I"` (`about.html`); `mailto`/`tel`, `<dl>` (`contacts.html`); якорі `#faq`, `#api`; `target="_blank"` + `rel`; `download`; «Догори» |
| 3 | `feedback.html`: 3 `fieldset`, усі типи полів, `label for`, `pattern`, `accept`, submit/reset |
| 4 | `schedule.html`: `caption`, `thead/tbody/tfoot`, `colspan`, `rowspan`, друга таблиця; `location.html`: `iframe` |
| 5 | `style.css`: типи селекторів, каскад (`.demo-cascade`), коментарі-розділи |
| 6 | класи, `id`, `:hover/:active/:focus/:visited`, `:nth-child`, `:first/last-child`, `::before/::after`, `[type=…]`, `:not()`, `:checked`, специфічність (`#demo-specificity-id`) |
| 7 | `box-sizing`, картки на Flexbox, тіні, градієнти, `transition`, `@keyframes`, `infinite`-пульсація, `filter: grayscale` |
| 8 | `header/nav/main/aside/footer`, `sticky`, `fixed` (банер, «Догори»), `relative/absolute` (бейдж), `display:none`, block vs inline-block |
| 9 | `62.5%` + `rem`, медіа-запити 1440 / 768 / 481–768 / 480 |
| 10 | `grid-template-areas` (3 варіанти), BEM, `.layout--wide` для таблиць, `docs/BEM-guide.md` |
| 11 | `calculator.html`, `js/calculator.js` (калькулятор, ІМТ, конвертер), «Показати більше», лічильник |
| 12 | `process.php`: `htmlspecialchars`, `preg_match`, `$topics`, `date()`, довжина, `formatPhone()`, `foreach`, `??` |
| 13 | `index-bootstrap.html`: navbar, grid, card, modal, form-control, table-responsive, alert, badge, 8+ утиліт |
| 14 | `404.html`, `robots.txt`, `sitemap.xml`, `alt`, унікальні `title`/`description`, відносні шляхи |
| 15 | акордеон, вкладки, JS-валідація, fetch з індикатором та `finally`, кнопка «Оновити дані», README |

## 3. Порівняння box-sizing (лаб. 7)

Картка з `width: 300px; padding: 20px; border: 5px`.
- `content-box`: видима ширина = 300 + 2·20 + 2·5 = **350 px**.
- `border-box`: видима ширина = **300 px** (padding і border входять у ширину).
Через це в проєкті глобально вказано `* { box-sizing: border-box; }`.

## 4. Обсяг власного CSS (лаб. 13)

- Ручна версія: `css/style.css` — близько 1300 рядків.
- Bootstrap-версія: `css/bootstrap-custom.css` — 13 рядків; решту дають класи Bootstrap.

## 5. Тестування в браузерах

> **Заповніть самостійно** — це перевірка на вашому комп'ютері.

| Що перевірити | Chrome | Firefox |
|---|---|---|
| Акордеон: відкритий лише один пункт | ☐ | ☐ |
| Вкладки перемикаються | ☐ | ☐ |
| Помилки валідації під полями | ☐ | ☐ |
| Блок API: індикатор, дані, кнопка «Оновити» | ☐ | ☐ |
| Картки, сітка, банер, «Догори» | ☐ | ☐ |
| Розбіжності, які знайшли: | | |

## 6. Чеклист готовності (лекція 15)

Позначайте після власної перевірки.

- [ ] Семантика: один `h1`, `header/nav/main/aside/footer` (перевірено в коді)
- [ ] Адаптивність: 4 профілі в DevTools (смартфон, смартфон у ландшафті, планшет, десктоп)
- [ ] Форми: HTML5 + JS + PHP (перевірте з некоректними даними)
- [ ] Швидкодія: зображення — легкі SVG, `loading="lazy"`
- [ ] SEO: унікальні `title`/`description`, `alt`, `robots.txt`, `sitemap.xml`
- [ ] Безпека: `htmlspecialchars` у PHP, `rel="noopener noreferrer"`, HTTPS на GitHub Pages
- [ ] Валідатор W3C для кожної сторінки (validator.w3.org)
- [ ] Крос-браузерність: Chrome + Firefox (розділ 5)

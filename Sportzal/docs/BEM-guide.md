# BEM-guide: блоки, елементи, модифікатори

Формат імен: `block__element--modifier`. Селектори «плоскі» (один клас), без вкладених `.card .title`.

| Блок | Елементи | Модифікатори |
|---|---|---|
| `layout` | `__header`, `__nav`, `__main`, `__aside`, `__footer` | `--wide` (макет без aside) |
| `site-header` | `__logo`, `__title`, `__slogan` | — |
| `nav` | `__list`, `__item`, `__link` | `__link--active` (поточна сторінка) |
| `banner` | `__text`, `__close` | — |
| `hero` | `__content`, `__title`, `__text`, `__links`, `__image` | — |
| `card` | `__image`, `__body`, `__title`, `__text`, `__button`, `__badge` | `--featured` |
| `btn` | — | `--secondary`, `--light`, `--pulse` |
| `section` | `__lead` | — |
| `benefits` | `__item` | — |
| `steps` | `__item` | — |
| `accordion` | `__item`, `__header`, `__body` | стан `.open` (JS) |
| `tabs` | `__bar`, `__btn`, `__panel` | стан `.active` (JS) |
| `api` | `__toolbar`, `__loading`, `__list`, `__item`, `__name`, `__error` | — |
| `widget` | `__title`, `__list` | — |
| `form` | `__fieldset`, `__legend`, `__field`, `__label`, `__input`, `__select`, `__textarea`, `__hint`, `__error`, `__choice`, `__counter`, `__actions`, `__button` | `__label--required`, `__input--invalid`, `__button--secondary` |
| `table` | `__caption`, `__cell` | `--schedule`, `--bells`, `--narrow`, `__cell--lunch`, `__cell--double` |
| `calc` | `__row`, `__result` | `__result--error` |
| `more` | — | `--open` |
| `notice` | — | `--visible` |
| `back-to-top` | — | `--visible` |
| `message-page` | `__code` | — |
| `demo-buttons` | `__btn` | `--block`, `--inline` |

Макет на Grid: `grid-template-areas` описано в `.layout` для десктопу, планшета (769–1024 px) та смартфона (до 768 px). Для сторінок із таблицями використовується окремий варіант `.layout--wide`.

/* ==========================================================
   js/app.js — спільний скрипт сайту спортзалу «Атлант»
   Лаб. 8 (кнопка «Догори», банер), лаб. 11 (DOM, події),
   лаб. 15 (акордеон, вкладки, валідація, fetch API)
   Кожен блок перевіряє, чи є потрібні елементи на поточній сторінці.
   ========================================================== */

"use strict";

/* ---------- 1. Банер: закриття (лаб. 8) ---------- */
function initBanner() {
  const banner = document.querySelector(".banner");
  const closeBtn = document.querySelector(".banner__close");
  if (!banner || !closeBtn) return;

  closeBtn.addEventListener("click", function () {
    banner.remove();
    document.body.classList.remove("has-banner");
  });
}

/* ---------- 2. Кнопка «Догори» з'являється після прокручування ---------- */
function initBackToTop() {
  const btn = document.querySelector(".back-to-top");
  if (!btn) return;

  window.addEventListener("scroll", function () {
    btn.classList.toggle("back-to-top--visible", window.scrollY > 300);
  });
}

/* ---------- 3. «Показати більше» (лаб. 11) ---------- */
// Функція з параметрами: перемикач видимості блоку
function toggleBlock(block, button, textOpen, textClosed) {
  const isOpen = block.classList.toggle("more--open");
  button.textContent = isOpen ? textOpen : textClosed;
  button.setAttribute("aria-expanded", String(isOpen));
}

function initShowMore() {
  const btn = document.querySelector("#showMoreBtn");
  const block = document.querySelector("#moreBlock");
  if (!btn || !block) return;

  btn.addEventListener("click", function () {
    toggleBlock(block, btn, "Згорнути", "Показати більше");
  });
}

/* ---------- 4. Лічильник кліків (лаб. 11) ---------- */
function initClickCounter() {
  const btn = document.querySelector("#counterBtn");
  const output = document.querySelector("#counterValue");
  if (!btn || !output) return;

  let count = 0; // let — значення змінюється

  btn.addEventListener("click", function () {
    count++;
    output.textContent = count;
  });
}

/* ---------- 5. Акордеон: відкритим лише один пункт (лаб. 15) ---------- */
function initAccordion() {
  const headers = document.querySelectorAll(".accordion__header");
  if (headers.length === 0) return;

  headers.forEach(function (header) {
    header.addEventListener("click", function () {
      const body = header.nextElementSibling;
      const wasOpen = body.classList.contains("open");

      // 1) спочатку закриваємо ВСІ пункти
      document.querySelectorAll(".accordion__body").forEach(function (item) {
        item.classList.remove("open");
      });
      headers.forEach(function (h) {
        h.setAttribute("aria-expanded", "false");
      });

      // 2) потім відкриваємо натиснутий (якщо він був закритий)
      if (!wasOpen) {
        body.classList.add("open");
        header.setAttribute("aria-expanded", "true");
      }
    });
  });
}

/* ---------- 6. Вкладки (лаб. 15) ---------- */
function initTabs() {
  const buttons = document.querySelectorAll(".tabs__btn");
  const panels = document.querySelectorAll(".tabs__panel");
  if (buttons.length === 0) return;

  // Остання обрана вкладка (просунуте завдання): зберігаємо у змінній,
  // а за можливості — ще й у sessionStorage в межах сесії.
  let lastTab = "about";
  try {
    lastTab = sessionStorage.getItem("lastTab") || lastTab;
  } catch (e) {
    /* sessionStorage недоступний — працюємо зі змінною */
  }

  function showTab(tabId) {
    panels.forEach(function (panel) {
      panel.classList.remove("active");
    });
    buttons.forEach(function (btn) {
      const isActive = btn.dataset.tab === tabId;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    const target = document.getElementById(tabId);
    if (target) target.classList.add("active");

    lastTab = tabId;
    try {
      sessionStorage.setItem("lastTab", lastTab);
    } catch (e) {
      /* ігноруємо */
    }
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      showTab(btn.dataset.tab);
    });
  });

  showTab(lastTab);
}

/* ---------- 7. Форма зворотного зв'язку: JS-валідація (лаб. 15) ---------- */
function setFieldError(input, message) {
  const holder = input.closest(".form__field");
  const errorBox = holder ? holder.querySelector(".form__error") : null;
  if (errorBox) errorBox.textContent = message;
  input.classList.toggle("form__input--invalid", message !== "");
  input.setAttribute("aria-invalid", message !== "" ? "true" : "false");
}

function validateForm(form) {
  let isValid = true;

  const name = form.elements["name"];
  const email = form.elements["email"];
  const phone = form.elements["phone"];
  const message = form.elements["message"];
  const agree = form.elements["agree"];

  // ім'я
  if (name.value.trim().length < 2) {
    setFieldError(name, "Ім'я має містити щонайменше 2 символи.");
    isValid = false;
  } else {
    setFieldError(name, "");
  }

  // email
  const emailValue = email.value.trim();
  if (emailValue === "" || emailValue.indexOf("@") === -1 || emailValue.indexOf(".", emailValue.indexOf("@")) === -1) {
    setFieldError(email, "Введіть коректну адресу, наприклад name@example.com.");
    isValid = false;
  } else {
    setFieldError(email, "");
  }

  // телефон: +380XXXXXXXXX
  if (!/^\+380[0-9]{9}$/.test(phone.value.trim())) {
    setFieldError(phone, "Формат телефону: +380501234567.");
    isValid = false;
  } else {
    setFieldError(phone, "");
  }

  // повідомлення
  if (message.value.trim().length < 10) {
    setFieldError(message, "Повідомлення має містити щонайменше 10 символів.");
    isValid = false;
  } else {
    setFieldError(message, "");
  }

  // згода з умовами
  if (!agree.checked) {
    setFieldError(agree, "Потрібно погодитися з умовами користування.");
    isValid = false;
  } else {
    setFieldError(agree, "");
  }

  return isValid;
}

function initFeedbackForm() {
  const form = document.querySelector("#feedbackForm");
  if (!form) return;

  // Якщо JS працює — вимикаємо стандартні бульбашки браузера і показуємо власні.
  // Без JS залишається HTML5-валідація (атрибути required, pattern тощо).
  form.noValidate = true;

  // max для дати народження = сьогодні
  const birth = form.elements["birthdate"];
  if (birth) birth.max = new Date().toISOString().split("T")[0];

  form.addEventListener("submit", function (event) {
    if (!validateForm(form)) {
      event.preventDefault(); // блокуємо відправку лише при помилках
      const firstInvalid = form.querySelector(".form__input--invalid");
      if (firstInvalid) firstInvalid.focus();
    }
    // Якщо все гаразд — форма реально відправляється на process.php,
    // де діє третій рівень перевірки (PHP).
  });

  // Кнопка «Очистити» також прибирає тексти помилок
  form.addEventListener("reset", function () {
    form.querySelectorAll(".form__error").forEach(function (box) {
      box.textContent = "";
    });
    form.querySelectorAll(".form__input--invalid").forEach(function (el) {
      el.classList.remove("form__input--invalid");
    });
    updateCounter();
  });

  // Лічильник символів у textarea (просунуте завдання)
  const textarea = form.elements["message"];
  const counter = document.querySelector("#messageCounter");

  function updateCounter() {
    if (!textarea || !counter) return;
    const max = Number(textarea.getAttribute("maxlength")) || 500;
    counter.textContent = textarea.value.length + " / " + max + " символів";
  }

  if (textarea) {
    textarea.addEventListener("input", updateCounter);
    updateCounter();
  }
}

/* ---------- 8. Дані з публічного API через fetch (лаб. 15) ---------- */
function initApiBlock() {
  const container = document.querySelector("#apiData");
  const button = document.querySelector("#loadDataBtn");
  const indicator = document.querySelector("#loadingIndicator");
  if (!container || !button || !indicator) return;

  const API_URL = "https://jsonplaceholder.typicode.com/users?_limit=5";

  async function loadData() {
    indicator.classList.remove("hidden"); // показуємо «Завантаження...»
    container.textContent = "";

    try {
      const response = await fetch(API_URL);
      if (!response.ok) {
        throw new Error("HTTP " + response.status);
      }
      const users = await response.json();

      const list = document.createElement("ul");
      list.className = "api__list";

      users.forEach(function (user) {
        const item = document.createElement("li");
        item.className = "api__item";

        const name = document.createElement("span");
        name.className = "api__name";
        name.textContent = user.name;

        const details = document.createElement("div");
        details.textContent = user.company.name + " · " + user.address.city + " · " + user.email;

        item.appendChild(name);
        item.appendChild(details);
        list.appendChild(item);
      });

      container.appendChild(list);
    } catch (error) {
      // дружнє повідомлення замість технічного тексту помилки
      const msg = document.createElement("p");
      msg.className = "api__error";
      msg.textContent = "Не вдалося завантажити дані, спробуйте пізніше.";
      container.appendChild(msg);
      console.error("Помилка запиту до API:", error);
    } finally {
      indicator.classList.add("hidden"); // ховаємо індикатор в обох випадках
    }
  }

  // Дебаунс (просунуте завдання): блокуємо кнопку на 2 секунди після кліку
  button.addEventListener("click", function () {
    button.disabled = true;
    loadData();
    setTimeout(function () {
      button.disabled = false;
    }, 2000);
  });

  loadData(); // перший запит при завантаженні сторінки
}

/* ---------- 9. Поточний рік у підвалі ---------- */
function initYear() {
  document.querySelectorAll(".js-year").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });
}

/* ---------- Запуск ---------- */
document.addEventListener("DOMContentLoaded", function () {
  initBanner();
  initBackToTop();
  initShowMore();
  initClickCounter();
  initAccordion();
  initTabs();
  initFeedbackForm();
  initApiBlock();
  initYear();
});

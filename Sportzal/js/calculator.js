/* ==========================================================
   js/calculator.js — калькулятор та конвертер температур (лаб. 11)
   ========================================================== */

"use strict";

/* ---------- Калькулятор ---------- */
// Повертає об'єкт { ok: boolean, text: string }
function calculate(a, b, operation) {
  let result;

  switch (operation) {
    case "+":
      result = a + b;
      break;
    case "-":
      result = a - b;
      break;
    case "*":
      result = a * b;
      break;
    case "/":
      if (b === 0) {
        return { ok: false, text: "Помилка: ділити на нуль не можна." };
      }
      result = a / b;
      break;
    default:
      return { ok: false, text: "Оберіть операцію зі списку." };
  }

  // округлення, щоб уникнути 0.1 + 0.2 = 0.30000000000000004
  result = Math.round(result * 1e10) / 1e10;
  return { ok: true, text: "Результат: " + result };
}

/* ---------- Конвертер температур ---------- */
function convertTemperature(value, direction) {
  if (direction === "c2f") {
    const f = Math.round((value * 9 / 5 + 32) * 100) / 100;
    return value + " °C = " + f + " °F";
  }
  const c = Math.round(((value - 32) * 5 / 9) * 100) / 100;
  return value + " °F = " + c + " °C";
}

/* ---------- Індекс маси тіла ---------- */
function calculateBmi(weightKg, heightCm) {
  const heightM = heightCm / 100;
  const bmi = Math.round((weightKg / (heightM * heightM)) * 10) / 10;

  let category;
  if (bmi < 18.5) {
    category = "недостатня вага";
  } else if (bmi < 25) {
    category = "норма";
  } else if (bmi < 30) {
    category = "надлишкова вага";
  } else {
    category = "ожиріння";
  }
  return "ІМТ: " + bmi + " (" + category + ")";
}

/* ---------- Допоміжне: показ результату ---------- */
function showResult(box, text, isError) {
  box.textContent = text;
  box.classList.toggle("calc__result--error", isError);
}

document.addEventListener("DOMContentLoaded", function () {
  /* --- калькулятор --- */
  const inputA = document.querySelector("#numA");
  const inputB = document.querySelector("#numB");
  const operation = document.querySelector("#operation");
  const calcResult = document.querySelector("#calcResult");

  document.querySelector("#calcBtn").addEventListener("click", function () {
    // значення з input — завжди рядок, тому явно приводимо до числа
    const rawA = inputA.value.trim();
    const rawB = inputB.value.trim();
    const a = Number(rawA);
    const b = Number(rawB);

    // результат не виводимо, доки обидва поля не заповнені коректно
    if (rawA === "" || rawB === "" || Number.isNaN(a) || Number.isNaN(b)) {
      showResult(calcResult, "Введіть обидва числа коректно.", true);
      return;
    }

    const outcome = calculate(a, b, operation.value);
    showResult(calcResult, outcome.text, !outcome.ok);
  });

  document.querySelector("#clearBtn").addEventListener("click", function () {
    inputA.value = "";
    inputB.value = "";
    calcResult.textContent = "";
    calcResult.classList.remove("calc__result--error");
    inputA.focus();
  });

  /* --- ІМТ --- */
  const bmiWeight = document.querySelector("#bmiWeight");
  const bmiHeight = document.querySelector("#bmiHeight");
  const bmiResult = document.querySelector("#bmiResult");

  document.querySelector("#bmiBtn").addEventListener("click", function () {
    const weight = Number(bmiWeight.value);
    const height = Number(bmiHeight.value);

    if (bmiWeight.value.trim() === "" || bmiHeight.value.trim() === "" || !(weight > 0) || !(height > 0)) {
      showResult(bmiResult, "Введіть вагу й зріст додатними числами.", true);
      return;
    }
    showResult(bmiResult, calculateBmi(weight, height), false);
  });

  /* --- конвертер --- */
  const tempInput = document.querySelector("#tempValue");
  const tempResult = document.querySelector("#tempResult");

  document.querySelector("#convertBtn").addEventListener("click", function () {
    const raw = tempInput.value.trim();
    const value = Number(raw);

    if (raw === "" || Number.isNaN(value)) {
      showResult(tempResult, "Введіть температуру числом.", true);
      return;
    }

    const direction = document.querySelector('input[name="direction"]:checked').value;
    showResult(tempResult, convertTemperature(value, direction), false);
  });
});

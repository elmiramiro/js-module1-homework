"use strict";

// ---------- МЕНЮ ----------
const task = prompt(
  "Введите номер задания (1–10):\n" +
  "1 — Возраст\n" +
  "2 — Цифра -> символ\n" +
  "3 — 3-значное: одинаковые цифры\n" +
  "4 — Високосный год\n" +
  "5 — 5-значное: палиндром\n" +
  "6 — Конвертер валют\n" +
  "7 — Скидка\n" +
  "8 — Круг в квадрат\n" +
  "9 — Тест (3 вопроса)\n" +
  "10 — Следующая дата"
);

switch (task) {
  case "1": task1(); break;
  case "2": task2(); break;
  case "3": task3(); break;
  case "4": task4(); break;
  case "5": task5(); break;
  case "6": task6(); break;
  case "7": task7(); break;
  case "8": task8(); break;
  case "9": task9(); break;
  case "10": task10(); break;
  default:
    alert("Нет такого задания. Введите число от 1 до 10.");
}

// ---------- ЗАДАНИЕ 1 ----------
function task1() {
  const age = Number(prompt("Введите ваш возраст"));

  if (Number.isNaN(age) || age < 0) {
    alert("Ошибка: введите корректный возраст");
  } else if (age <= 2) {
    alert("Ребёнок");
  } else if (age <= 11) {
    alert("Ребёнок");
  } else if (age <= 18) {
    alert("Подросток");
  } else if (age < 60) {
    alert("Взрослый");
  } else {
    alert("Пенсионер");
  }
}

// ---------- ЗАДАНИЕ 2 ----------

function task2() {
  const digit = prompt("Введите цифру от 0 до 9");

  switch (digit) {
    case "0":
      alert(")");
      break;
    case "1":
      alert("!");
      break;
    case "2":
      alert("@");
      break;
    case "3":
      alert("#");
      break;
    case "4":
      alert("$");
      break;
    case "5":
      alert("%");
      break;
    case "6":
      alert("^");
      break;
    case "7":
      alert("&");
      break;
    case "8":
      alert("*");
      break;
    case "9":
      alert("(");
      break;
    default:
      alert("Ошибка: введите одну цифру от 0 до 9");
  }
}


// ---------- ЗАДАНИЕ 3 ----------
function task3() {
  const value = prompt("Введите трёхзначное число");

  // проверка на корректность
  if (value === null || value.length !== 3 || isNaN(value)) {
    alert("Ошибка: введите корректное трёхзначное число");
    return;
  }

  const a = value[0];
  const b = value[1];
  const c = value[2];

  if (a === b || a === c || b === c) {
    alert("В числе есть одинаковые цифры");
  } else {
    alert("Все цифры разные");
  }
}


// ---------- ЗАДАНИЕ 4 ----------
function task4() {
  const year = Number(prompt("Введите год"));

  if (!Number.isInteger(year) || year <= 0) {
    alert("Ошибка: введите корректный год");
    return;
  }

  const isLeap =
    (year % 400 === 0) ||
    (year % 4 === 0 && year % 100 !== 0);

  if (isLeap) {
    alert("Год високосный");
  } else {
    alert("Год не високосный");
  }
}


// ---------- ЗАДАНИЕ 5 ----------
function task5() {
  const value = prompt("Введите пятизначное число");

  // проверка корректности
  if (value === null || value.length !== 5 || isNaN(value)) {
    alert("Ошибка: введите корректное пятизначное число");
    return;
  }

  const isPalindrome = value === value.split("").reverse().join("");

  if (isPalindrome) {
    alert("Число является палиндромом");
  } else {
    alert("Число не является палиндромом");
  }
}


// ---------- ЗАДАНИЕ 6 ----------
function task6() {
  const usd = Number(prompt("Введите сумму в долларах (USD)"));

  if (isNaN(usd) || usd <= 0) {
    alert("Ошибка: введите корректную сумму");
    return;
  }

  const currency = prompt(
    "Выберите валюту:\nEUR — евро\nUAN — гривна\nAZN — манат"
  );

  let result;

  switch (currency) {
    case "EUR":
      result = usd * 0.92;   // примерный курс
      alert(usd + " USD = " + result.toFixed(2) + " EUR");
      break;

    case "UAN":
      result = usd * 38.0;   // примерный курс
      alert(usd + " USD = " + result.toFixed(2) + " UAN");
      break;

    case "AZN":
      result = usd * 1.7;    // примерный курс
      alert(usd + " USD = " + result.toFixed(2) + " AZN");
      break;

    default:
      alert("Ошибка: выберите EUR, UAN или AZN");
  }
}


// ---------- ЗАДАНИЕ 7 ----------
function task7() {
  const sum = Number(prompt("Введите сумму покупки"));

  if (isNaN(sum) || sum <= 0) {
    alert("Ошибка: введите корректную сумму");
    return;
  }

  let discount = 0;

  if (sum >= 200 && sum < 300) {
    discount = 0.03;
  } else if (sum >= 300 && sum < 500) {
    discount = 0.05;
  } else if (sum >= 500) {
    discount = 0.07;
  }

  const total = sum * (1 - discount);

  if (discount > 0) {
    alert(
      "Скидка: " + (discount * 100) + "%\n" +
      "Сумма к оплате: " + total.toFixed(2)
    );
  } else {
    alert(
      "Скидка не предоставляется\n" +
      "Сумма к оплате: " + total.toFixed(2)
    );
  }
}


/// ---------- ЗАДАНИЕ 8 ----------
function task8() {
  const circumference = Number(prompt("Введите длину окружности"));
  const perimeter = Number(prompt("Введите периметр квадрата"));

  if (
    isNaN(circumference) || circumference <= 0 ||
    isNaN(perimeter) || perimeter <= 0
  ) {
    alert("Ошибка: введите корректные положительные значения");
    return;
  }

  const diameter = circumference / Math.PI;
  const side = perimeter / 4;

  if (diameter <= side) {
    alert("Окружность помещается в квадрат");
  } else {
    alert("Окружность НЕ помещается в квадрат");
  }
}


/// ---------- ЗАДАНИЕ 9 ----------
function task9() {
  let score = 0;

  // Вопрос 1
  const q1 = prompt(
    "Вопрос 1:\n" +
    "Сколько будет 2 + 2?\n" +
    "1) 3\n" +
    "2) 4\n" +
    "3) 5"
  );

  if (q1 === "2") {
    score += 2;
  }

  // Вопрос 2
  const q2 = prompt(
    "Вопрос 2:\n" +
    "Какой язык используется для веб-страниц?\n" +
    "1) Python\n" +
    "2) Java\n" +
    "3) JavaScript"
  );

  if (q2 === "3") {
    score += 2;
  }

  // Вопрос 3
  const q3 = prompt(
    "Вопрос 3:\n" +
    "Какой оператор используется для ветвления?\n" +
    "1) for\n" +
    "2) if\n" +
    "3) let"
  );

  if (q3 === "2") {
    score += 2;
  }

  alert("Ваш результат: " + score + " баллов");
}


// ---------- ЗАДАНИЕ 10 ----------
function task10() {
  const day = Number(prompt("Введите день (1-31)"));
  const month = Number(prompt("Введите месяц (1-12)"));
  const year = Number(prompt("Введите год"));

  if (
    !Number.isInteger(day) || !Number.isInteger(month) || !Number.isInteger(year) ||
    year <= 0 || month < 1 || month > 12 || day < 1 || day > 31
  ) {
    alert("Ошибка: введите корректную дату");
    return;
  }

  // Создаём дату. В JavaScript месяц: 0–11, поэтому month - 1
  const dt = new Date(year, month - 1, day);

  // Проверка, что введённая дата реально существует (например, 31.02 не существует)
  if (
    dt.getFullYear() !== year ||
    dt.getMonth() !== (month - 1) ||
    dt.getDate() !== day
  ) {
    alert("Ошибка: такой даты не существует");
    return;
  }

  // Прибавляем 1 день
  dt.setDate(dt.getDate() + 1);

  const nextDay = dt.getDate();
  const nextMonth = dt.getMonth() + 1;
  const nextYear = dt.getFullYear();

  alert("Следующая дата: " + nextDay + "." + nextMonth + "." + nextYear);
}

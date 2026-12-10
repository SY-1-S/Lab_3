const names = ["Андрій", "Марія", "Олег", "Ірина", "Тарас", "Софія"];
const cities = ["Харків", "Київ", "Львів", "Одеса", "Дніпро", "Полтава"];

const input = document.getElementById("interval");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const msg = document.getElementById("msg");
const out = document.getElementById("out");

let timer;
let table;
let number;

// випадковий елемент масиву
function randomItem(array) {
  const index = Math.floor(Math.random() * array.length);
  return array[index];
}

// випадкове число від 0 до 100
function randomNumber() {
  return Math.floor(Math.random() * 101);
}

// додавання нового рядка
function addRow() {
  number = number + 1;

  const row = table.insertRow();

  if (number % 2 === 0) {
    row.className = "even";
  } else {
    row.className = "odd";
  }

  row.insertCell().textContent = number;
  row.insertCell().textContent = randomItem(names);
  row.insertCell().textContent = randomItem(cities);
  row.insertCell().textContent = randomNumber();
}

// кнопка "Старт"
function start() {
  const interval = Number(input.value);

  if (interval < 100) {
    msg.textContent = "Вкажіть інтервал не менше 100 мс.";
    return;
  }

  msg.textContent = "";
  number = 0;

  out.innerHTML = "<table><tr class='first'><th>№</th><th>Ім'я</th><th>Місто</th><th>Бал</th></tr></table>";
  table = out.querySelector("table");

  timer = setInterval(addRow, interval);

  startButton.disabled = true;
  stopButton.disabled = false;
}

// кнопка "Стоп"
function stop() {
  clearInterval(timer);

  startButton.disabled = false;
  stopButton.disabled = true;
}

startButton.addEventListener("click", start);
stopButton.addEventListener("click", stop);
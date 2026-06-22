const days = [
  "Sunday",
  "Monday",
  "Tuesday",
  "Wednesday",
  "Thursday",
  "Friday",
  "Saturday",
];
const input = prompt("Enter a date (DD.MM.YYYY):");
const parts = input.split(".");
const date = new Date(parts[2], parts[1] - 1, parts[0]);

const dayName = days[date.getDay()];

console.log(`The day is: ${dayName}`);


// задача 2

const now = new Date();

// 1. Достаем часы и минуты
const hours = now.getHours();
const minutes = now.getMinutes();

// 2. Переводим часы в минуты (умножаем на 60) и прибавляем оставшиеся минуты
const totalMinutes = (hours * 60) + minutes;

console.log(`Minutes passed since midnight: ${totalMinutes}`);
// задача 3

// Тестовые даты рождения двух пользователей
const user1Input = "15.03.2000";
const user2Input = "20.10.2005";

// Разбираем первую дату
const parts1 = user1Input.split('.');
const date1 = new Date(parts1[2], parts1[1] - 1, parts1[0]);

// Разбираем вторую дату
const parts2 = user2Input.split('.');
const date2 = new Date(parts2[2], parts2[1] - 1, parts2[0]);

// Сравниваем даты: у кого дата БОЛЬШЕ, тот родился ПОЗЖЕ (то есть он моложе)
if (date1 > date2) {
    console.log("The first user is younger.");
} else if (date1 < date2) {
    console.log("The second user is younger.");
} else {
    console.log("They are the same age.");
}

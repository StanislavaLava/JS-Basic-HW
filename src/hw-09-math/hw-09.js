// задача 1
const s1 = 3;
const s2 = 5;
const s3 = 4;

// 1. Находим гипотенузу
const hypotenuse = Math.max(s1, s2, s3);

// 2. Считаем удвоенный квадрат гипотенузы через ** 2
const target = 2 * hypotenuse ** 2;

// 3. Считаем сумму квадратов всех сторон через ** 2
const sum = s1 ** 2 + s2 ** 2 + s3 ** 2;

// 4. Проверяем условие
if (sum === target) {
  console.log("The triangle is right-angled.");
} else {
  console.log("The triangle is not right-angled.");
}
// задача 2
const r = +prompt("Enter radius R:");
const length = 2 * Math.PI * r;
const area = Math.PI * r ** 2;
console.log(`Длина окружности: ${length}`);
console.log(`Площадь круга: ${area}`);

// задача 3
const a = +prompt("Enter coefficient a:");
const b = +prompt("Enter coefficient b:");
const c = +prompt("Enter coefficient c:");

// 1. Считаем дискриминант
const d = b ** 2 - 4 * a * c;

// 2. Проверяем знаки дискриминанта
if (d > 0) {
  // Два корня
  const x1 = (-b + Math.sqrt(d)) / (2 * a);
  const x2 = (-b - Math.sqrt(d)) / (2 * a);
  console.log(`Уравнение имеет два корня: x1 = ${x1}, x2 = ${x2}`);
} else if (d === 0) {
  // Один корень
  const x = -b / (2 * a);
  console.log(`Уравнение имеет один корень: x = ${x}`);
} else {
  // Корней нет
  console.log("Уравнение не имеет действительных корней.");
}

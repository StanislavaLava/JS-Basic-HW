// задача 1
let sum = 0;
let num = 50;

while (num <= 100) {
  sum = sum + num;
  num++;
}
console.log(sum);

// задача 2
const number = 7;
for (let i = 1; i <= 10; i++) {
  let result = number * i;
  console.log(`${number} x ${i} = ${result}`);
}

// задача 3
const n = prompt("Enter a number:");
let totalSum = 0;
let count = 0;

for (let i = 1; i <= n; i++) {
  if (i % 2 !== 0) {
    totalSum += i;
    count++;
  }
}
const average = totalSum / count;
console.log(`Average of odd numbers from 1 to ${n} is: ${average}`);

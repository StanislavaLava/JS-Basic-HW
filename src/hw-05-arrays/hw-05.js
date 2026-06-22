// задача 1
const nums = [2, 3, 4, 5, 6, 7, 56, 9, 10, 23];
let sum = 0;
nums.forEach(function (el) {
  sum = sum + el;
});

console.log(sum);

// задача 2
const doubledNums = nums.map(function (el) {
  let modified = el * 2;
  return modified;
});
console.log(doubledNums);

// задача 2
const max = Math.max(...nums);
const min = Math.min(...nums);
console.log(`Max: ${max}, Min: ${min}`);

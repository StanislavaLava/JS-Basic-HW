module.exports = { diff, isWord, pow };

// задача 1
function diff(a, b) {
  return Math.abs(a - b);
}
console.log(diff(11, 5));

// задача 2
function isWord(str) {
  return str.split(" ").length === 1;
}

console.log(isWord("Hello"));
console.log(isWord("Hello JS"));

// задача 3
function pow(a, x) {
  return Math.pow(a, x);
}

console.log(pow(6, 2));

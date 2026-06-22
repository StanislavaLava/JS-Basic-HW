// задача 1
let user = {
  name: "John",
};
user.age = prompt("Enter a number:");
console.log(user);

// задача 2
const admin = Object.assign({}, user, { role: "admin" });
console.log(user, admin);

// задача 3

let { name, age } = user;
console.log(name, age);

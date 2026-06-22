// задача 1
const dateStr = prompt("Enter a date in the format DD.MM.YYYY:");
const dateRegex = /^\d{2}\.\d{2}\.\d{4}$/;

if (dateRegex.test(dateStr)) {
  console.log("This is a date!");
} else {
  console.log("This is not a date!");
}
// задача 2
const emailStr = prompt("Enter your eMail:");
const emailRegex = /^[a-zA-Z0-9._%-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,6}$/;
if (emailRegex.test(emailStr)) {
  console.log("This is an email!");
} else {
  console.log("This is not an email!");
}

// задача 3

const phoneStr = prompt("Enter your phone number:");
const phoneRegex = /^(\+7|8)\d{10}$/;
if (phoneRegex.test(phoneStr)) {
  console.log("This is a phone number!");
} else {
  console.log("This is not a phone number!");
}

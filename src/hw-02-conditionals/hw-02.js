// задача 1
const a = 467;
const b = 555;
if (a > b) {
  console.log(a);
} else {
  console.log(b);
}

// задача 1
const monthNum = prompt("Enter a number from 1 to 12:");
let month;
switch (monthNum) {
  case "1":
    month = "January";
    break;
  case "2":
    month = "February";
    break;
  case "3":
    month = "March";
    break;
  case "4":
    month = "April";
    break;
  case "5":
    month = "May";
    break;
  case "6":
    month = "June";
    break;
  case "7":
    month = "July";
    break;
  case "8":
    month = "August";
    break;
  case "9":
    month = "September";
    break;
  case "10":
    month = "October";
    break;
  case "11":
    month = "November";
    break;
  case "12":
    month = "December";
    break;
}

console.log(month);

// задача 3
const circle = 55;
const square = 43;
const squareSide = Math.sqrt(square);
const circleDiameter = 2 * Math.sqrt(circle / Math.PI);
if (circleDiameter <= squareSide) {
  console.log("The circle fits inside the square.");
} else {
  console.log("The circle does not fit inside the square.");
}

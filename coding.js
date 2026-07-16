// Q1 :
// -----

// console.log(+("123") + 7); // 130
// console.log(Number("123") + 7); // 130

//================================================
// Q2 :
// -----

/* let falsy = 0;
console.log(!falsy ? "InValid" : "Valid"); // InValid */

//================================================
// Q3 :
// -----

/* for (let i = 0; i <= 10; i++) {
  if (i % 2 == 1) {
    console.log(i);
  } else {
    continue;
  }
} */

//================================================
// Q4 :
// -----

/* const arr = [1, 2, 3, 4, 5];
console.log(arr.filter((num) => num % 2 == 0)); */

//================================================
// Q5 :
// -----

/* let arr1 = [1, 2, 3], arr2 = [4, 5, 6];
console.log([...arr1, ...arr2]);
// console.log(arr1.concat(arr2)); */

//================================================
// Q6 :
// -----

/* const dayNumber = 2;
switch (dayNumber) {
  case 1:
    console.log("Sunday");
    break;
  case 2:
    console.log("Monday");
    break;
  case 3:
    console.log("Tuesday");
    break;
  case 4:
    console.log("Wednesday");
    break;
  case 5:
    console.log("Thursday");
    break;
  case 6:
    console.log("Friday");
    break;
  case 7:
    console.log("Saturday");
    break;
  default:
    console.log("Invalid day number");
} */

//================================================
// Q7 :
// -----

/* const arr = ["a", "ab", "abc"];
console.log(arr.map((str) => str.length)); */

//================================================
// Q8 :
// -----

/* function checkDivision(num) {
  return num % 3 == 0 && num % 5 == 0
    ? "Divisible by both”"
    : "Not divisible by both";
}
console.log(checkDivision(15));
console.log(checkDivision(5)); */

//================================================
// Q9 :
// -----

// const square = (num) => num * num;

//================================================
// Q10 :
// -----

/* const destructObject = ({ name, age }) => {
  return `${name} is ${age} years old`;
};

console.log(
  destructObject({
    name: "Sayed Mokdam",
    age: 20,
  }),
); */

//================================================
// Q11 :
// -----

/* function sum() {
  return Array.from(arguments).reduce((a, b) => a + b);
}

console.log(sum(1, 2, 3, 4, 5)); */

//================================================
// Q12 :
// -----

/* function promise() {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      resolve("Success");
    }, 3000);
  });
}
promise().then((res) => console.log(res)); */

//================================================
// Q13 :
// -----

/* function findLargest(arr) {
  return arr.reduce((a, b) => (a > b ? a : b));
  // return math.max(...arr); // Another way using Math object
}
console.log(findLargest([10, 30, 20, 50, 40])); */

//================================================
// Q14 :
// -----

/* function getKeys(obj) {
  return Object.keys(obj);
  // let keys = [];
  // for (let key in obj) {
  //   keys.push(key);
  // }
  // return keys;
}
console.log(getKeys({ name: "Sayed Mokdam", age: 20, salary: 30000 })); */

//================================================
// Q15 :
// -----

/* const splitString = (str) => str.split(" ");

console.log(splitString("The quick brown fox")); */

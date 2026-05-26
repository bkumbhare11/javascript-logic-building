// Convert array to object (index as key)

let arr = ["apple", "mango", "bananna"];
let obj = {};

arr.forEach((el, i) => {
  obj[i] = el;
});

console.log(obj);

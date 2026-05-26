// Capitalize first letter of each word

let str = "javascript is a programming language";

let arr = str.split(" ");
let result = "";

for (let i = 0; i < arr.length; i++) {
  result += arr[i][0].toUpperCase() + arr[i].slice(1) + " ";
}

console.log(result.trim());

// 2.  Using Map

let ans = str
  .split(" ")
  .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
  .join(" ");

console.log(ans);

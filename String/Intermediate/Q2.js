// Reverse each word in a sentence (keeping word order)

let str = "hello world";
let result = "";

let arr = str.split(" ");

for (let i = 0; i < arr.length; i++) {
  result += arr[i].split("").reverse().join("") + " ";
}

console.log(result.trim());

// Using Map Method
let ans = str
  .split(" ")
  .map((word) => word.split("").reverse().join(""))
  .join(" ");

console.log(ans);

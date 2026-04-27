// Find length of a string without .length

// 1. For Of Loop
let str = "Adam";

let count = 0;

for (let char of str) {
  count++;
}

console.log(count);

// 2. While Loop

while (str[count] !== undefined) {
  count++;
}
console.log(count);

// Find missing number from 1 to N

let arr = [1, 2, 3, 5];

let n = 5;
let sum = (n * (n + 1)) / 2;
let total = 0;

for (let i = 0; i < arr.length; i++) {
  total += arr[i];
}

let missingNumber = sum - total;
console.log(missingNumber);

// 2. Missing more than one number

let arr2 = [1, 2, 4, 5, 7, 8, 9];
let missing = [];

for (let i = 1; i <= 9; i++) {
  if (arr2.includes(i)) {
    continue;
  } else {
    missing.push(i);
  }
}

console.log(missing);

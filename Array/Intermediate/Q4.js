// Move all zeros to the end

let arr = [1, 0, 2, 3, 0, 0, 4, 5, 6, 0, 7];

let numbers = [];
let zeros = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] === 0) {
    zeros.push(arr[i]);
  } else {
    numbers.push(arr[i]);
  }
}

let result = [...numbers, ...zeros];
console.log(result);

// 2. Using Filter Method
0;
let nums = arr.filter((num) => num !== 0);
let zero = arr.filter((num) => num === 0);

let ans = [...nums, ...zeros];
console.log(ans);

// More Short Way

let finalAns = [
  ...arr.filter((num) => num !== 0),
  ...arr.filter((num) => num === 0),
];

console.log(finalAns);

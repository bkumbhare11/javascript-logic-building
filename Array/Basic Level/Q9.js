// Remove a specific element from an array

let arr = [1, 2, 3, 4, 5];

let element = 3;

let result = [];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] !== element) {
    result.push(arr[i]);
  }
}

console.log(result);

// Using filter method

let resultArr = arr.filter((el) => el !== element);
console.log(resultArr);

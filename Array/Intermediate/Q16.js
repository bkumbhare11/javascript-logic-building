// Flatten a nested array (without .flat())

let arr = [1, [2, 3], [4, 5], 6];

function nestedArr(arr) {
  let result = [];

  for (let i = 0; i < arr.length; i++) {
    if (Array.isArray(arr[i])) {
      arr[i].forEach((a) => result.push(a));
    } else {
      result.push(arr[i]);
    }
  }
  return result;
}
console.log(nestedArr([1, [2, 3], [4, 5], 6]));

// 2. if we have multipe nesting

function multipeNestedArr(arr) {
  let result = arr
    .toString()
    .split(",")
    .map((num) => parseInt(num));

  return result;
}

console.log(multipeNestedArr([1, [2, 3], [[[4, 5]]], 6]));

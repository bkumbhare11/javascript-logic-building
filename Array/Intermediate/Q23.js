// Sum of all elements except the largest one

function sum(arr) {
  let sortedArr = arr.sort((a, b) => b - a);
  let sum = sortedArr.slice(1).reduce((acc, curr) => acc + curr);
  return sum;
}

console.log(sum([2, 4, 5, 1, 3]));

// Find second smallest number

let arr = [1, 2, 5, 3, 4, 6];

arr.sort((a, b) => a - b);

let secondSmallest = arr[1];
console.log(secondSmallest);

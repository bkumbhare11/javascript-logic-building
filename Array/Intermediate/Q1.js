// Find second largest number

let arr = [1, 2, 5, 3, 4, 6];

arr.sort((a, b) => b - a);

let secondLargest = arr[1];
console.log(secondLargest);

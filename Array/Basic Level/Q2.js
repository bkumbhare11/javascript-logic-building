// Find the largest number in an array

let arr = [1, 4, 3, 8, 2, 0];
let largest = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] > largest) {
    largest = arr[i];
  }
}

console.log(largest);

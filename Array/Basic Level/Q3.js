// Find the smallest number in an array

let arr = [2, 5, 3, 1, 7, 8, 6, 9];

let smallest = arr[0];

for (let i = 0; i < arr.length; i++) {
  if (arr[i] < smallest) {
    smallest = arr[i];
  }
}

console.log(smallest);

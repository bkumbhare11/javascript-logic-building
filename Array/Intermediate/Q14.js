// Find maximum difference between two elements

let arr = [2, 3, 10, 6, 4, 8, 1];

function maxDifference(arr) {
  let difference = 0;
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[j] - arr[i] > difference) {
        difference = arr[j] - arr[i];
      }
    }
  }

  return difference;
}

console.log(maxDifference([2, 3, 10, 6, 4, 8, 1]));
console.log(maxDifference([7, 9, 5, 6, 3, 2]));

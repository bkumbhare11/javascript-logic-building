// Find all pairs that sum to a given number

function findPairs(arr, targetSum) {
  let pairs = [];

  for (let i = 0; i < arr.length; i++) {
    for (let j = i; j < arr.length; j++) {
      if (arr[i] + arr[j] === targetSum) {
        pairs.push([arr[i], arr[j]]);
      }
    }
  }

  return pairs;
}

console.log(findPairs([2, 4, 3, 5, 6, 1, 7], 7));

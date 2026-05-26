// Check if two arrays are equal (same values & order)

function checkArr(arr1, arr2) {
  if (arr1.length !== arr2.length) {
    return "Array's have different length";
  } else {
    for (let i = 0; i < arr1.length; i++) {
      if (arr1[i] !== arr2[i]) {
        return "Both array's are equal but have different values or order";
      }
    }
  }
  return "Both array's are equal and have same values & order";
}

console.log(checkArr([1, 2, 3], [1, 2, 3]));

console.log(checkArr([1, 2, 3], [1, 2, 2]));

console.log(checkArr([1, 2, 3], [1, 2, 3, 4]));

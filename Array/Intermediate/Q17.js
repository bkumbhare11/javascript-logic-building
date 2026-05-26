// Find the union of two arrays

let arr = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];
function union(arr, arr2) {
  let newArr = [...arr, ...arr2];
  let result = [];
  for (let i = 0; i < newArr.length; i++) {
    if (result.includes(newArr[i])) {
      continue;
    } else {
      result.push(newArr[i]);
    }
  }

  return result;
}

console.log(union([1, 2, 3, 4], [3, 4, 5, 6]));

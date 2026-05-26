// Remove falsy values from an array (false, null, 0, "")

function removeFalsyValues(arr) {
  let result = [];
  let falsyValues = [0, null, undefined, "", NaN, false];

  for (let i = 0; i < arr.length; i++) {
    if (!falsyValues.includes(arr[i])) {
      result.push(arr[i]);
    }
  }
  return result;
}

console.log(
  removeFalsyValues([0, 1, false, 2, "", 3, null, "Hello", undefined, NaN]),
);

// 2. More Simple way

let arr = [0, 1, false, 2, "", 3, null, "Hello", undefined, NaN];
let newArr = [];
for (let i = 0; i < arr.length; i++) {
  if (arr[i]) {
    newArr.push(arr[i]);
  }
}
console.log(newArr);

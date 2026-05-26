// Count occurrences of each element

let arr = ["apple", "orange", "banana", "apple", "coconut", "orange", "banana"];

let result = {};

for (let key of arr) {
  if (result[key]) {
    result[key] += 1;
  } else {
    result[key] = 1;
  }
}

console.log(result);

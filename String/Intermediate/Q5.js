// Count occurrences of each character in a string

let str = "hello world";

let obj = {};

for (let char of str.split(" ").join("")) {
  if (obj[char]) {
    obj[char] += 1;
  } else {
    obj[char] = 1;
  }
}

console.log(obj);

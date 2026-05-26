// Find most repeated character in a string

let str = "JavaScript";
let obj = {};

for (let key of str) {
  if (obj[key]) {
    obj[key] += 1;
  } else {
    obj[key] = 1;
  }
}
console.log(obj);

let mostRepeatedChar = "";
let maxCount = 0;

for (let char in obj) {
  if (obj[char] > maxCount) {
    mostRepeatedChar = char;
    maxCount = obj[char];
  }
}

console.log(mostRepeatedChar, maxCount);

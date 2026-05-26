// Find index of first non-repeating character

let str = "leetcode";

function firstNonRepeatingCharacter(str) {
  let obj = {};

  for (let key of str) {
    if (obj[key]) {
      obj[key] += 1;
    } else {
      obj[key] = 1;
    }
  }

  let Character;
  let index;
  console.log(obj);

  for (let i = 0; i < str.length; i++) {
    let char = str[i];

    if (obj[char] === 1) {
      Character = char;
      index = i;
      break;
    }
  }

  return `The first non-repeating charachter is ${Character} at position ${index}`;
}

console.log(firstNonRepeatingCharacter("LeetCode"));

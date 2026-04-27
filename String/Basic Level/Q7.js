// Count consonants in a string

let str = "JavaScript";
let vowels = "AEIOUaeiou";

let vowelCount = 0;
let consonentCount = 0;

for (let i = 0; i < str.length; i++) {
  if (vowels.includes(str[i])) {
    vowelCount++;
  } else {
    consonentCount++;
  }
}

console.log("Vowel: ", vowelCount);
console.log("Consonent: ", consonentCount);

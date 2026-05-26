// Find all vowels and their positions

let str = "JavaScripti";

let vowels = "aeiouAEIOU";

for (let i = 0; i < str.length; i++) {
  if (vowels.includes(str[i])) {
    console.log(`Vowel ${str[i]} is at place ${i}`);
  }
}

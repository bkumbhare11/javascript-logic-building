// Check if string contains only alphabets

let str = "javascript";
let onlyAlphabets = true;

for (let i = 0; i < str.length; i++) {
  let char = str[i];

  // Check: Kya ye lowercase 'a-z' ya uppercase 'A-Z' ke beech mein HAI?
  let isAlphabet = (char >= "a" && char <= "z") || (char >= "A" && char <= "Z");

  if (!isAlphabet) {
    onlyAlphabets = false;
    break; // Ek bhi number ya space mila toh aage check karne ka fayda nahi
  }
}

if (onlyAlphabets) {
  console.log("String only has alphabets");
} else {
  console.log("String has numbers, spaces, or special characters");
}

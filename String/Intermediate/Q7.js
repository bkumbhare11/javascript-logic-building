// Check if two strings are anagrams

let word1 = "heart";
let word2 = "earth";

if (word1.length !== word2.length) {
  console.log("Strings have different length and canot be anagrams");
} else if (
  word1.split("").sort().join("") === word2.split("").sort().join("")
) {
  console.log("Two strings are anagrams");
} else {
  console.log("Strings are equal but not anagrams");
}

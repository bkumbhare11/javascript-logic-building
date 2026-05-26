// Check if string is a palindrome

let str = "Naman";

if (str.toLowerCase() === str.split("").reverse().join("").toLowerCase()) {
  console.log("Palindrome");
} else {
  console.log("Not a Palindrome");
}

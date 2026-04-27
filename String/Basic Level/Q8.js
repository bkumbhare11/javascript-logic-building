// Check if string contains a substring (without includes)

let str = "JavaScript";

let substring = "Script";
let result = false;

for (let i = 0; i <= str.length - substring.length; i++) {
  if (str.slice(i, i + substring.length) === substring) {
    result = true;
  }
}

console.log(result);

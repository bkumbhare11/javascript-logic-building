// Remove duplicate characters from a string

let str = "hello world";

let result = "";

for (let i = 0; i < str.length; i++) {
  if (!result.includes(str[i])) {
    result += str[i];
  }
}
console.log(result);

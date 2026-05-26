// Convert string to snake_case

function snakeCase(str) {
  let result = "";

  for (let i = 0; i < str.length; i++) {
    if (str[i] === str[i].toUpperCase()) {
      result += "_" + str[i].toLowerCase();
    } else {
      result += str[i];
    }
  }
  return;
}

snakeCase("helloBackendDevelopment");

// 2. If we have normal string

let str = "Hello Backend Development";
let arr = str.split(" ");
let result = "";

for (let i = 0; i < arr.length; i++) {
  if (i === 0) {
    result += arr[i][0].toLowerCase() + arr[i].slice(1);
  } else {
    result += "_" + arr[i][0].toLowerCase() + arr[i].slice(1);
  }
}

console.log(result);

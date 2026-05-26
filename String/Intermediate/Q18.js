// Convert string to camelCase

function camelCase(str) {
  let result = "";
  let capitalizeNext = false;

  for (let i = 0; i < str.length; i++) {
    if (str[i] === "_") {
      capitalizeNext = true;
    } else {
      if (capitalizeNext) {
        result += str[i].toUpperCase();
        capitalizeNext = false;
      } else {
        result += str[i];
      }
    }
  }

  return result;
}

console.log(camelCase("hello_backend_development"));

// 2 If we have normal string

function camelCase2(str) {
  let arr = str.trim().split(" ");
  let result = "";

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] === "") continue;
    if (i == 0) {
      result += arr[i].toLowerCase();
    } else {
      result += arr[i][0].toUpperCase() + arr[i].slice(1);
    }
  }

  return result;
}

console.log(camelCase2("Hello backend   development"));

// Replace a word in a string (without replace)

let str = "Hello from Javascript";

let replace = "from";
let newWord = "I am learning";

let splitterArr = str.split(" ");

splitterArr.splice(splitterArr.indexOf(replace), 1, newWord);

let result = splitterArr.join(" ");

console.log(result);

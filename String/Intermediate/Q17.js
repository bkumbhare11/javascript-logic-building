// Repeat a string N times without .repeat()

function repeatString(str, count) {
  let result = "";

  for (let i = 0; i < count; i++) {
    result += str;
  }

  return result;
}

console.log(repeatString("Code", 3));

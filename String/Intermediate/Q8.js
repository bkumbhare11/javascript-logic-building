// Check if string contains only digits

let str = "12a5";
let isDigitOnly = true;

for (let i = 0; i < str.length; i++) {
  if (str[i] < "0" || str[i] > "9") {
    isDigitOnly = false;
    break;
  }
}

if (isDigitOnly) {
  console.log("String has only digits");
} else {
  console.log("String has characters or empty space");
}

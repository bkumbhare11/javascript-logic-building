// Check if array is a palindrome

function checkPalindrome(arr) {
  let reversedArr = [...arr].reverse();
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== reversedArr[i]) {
      return "Array is not a palindrome";
    }
  }
  return "Array is palindrome";
}

console.log(checkPalindrome([1, 2, 3, 2, 1]));

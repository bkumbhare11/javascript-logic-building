// Count number of words in a string

function countWords(str) {
  let wordsCount = 0;
  let arr = str.trim().split(" ");

  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== "") {
      wordsCount++;
    }
  }

  return wordsCount;
}

console.log(countWords("   NodeJS and Express   are amazing   for backend   "));

// Find the longest word in a sentence

function longestWord(sentence) {
  let sentenceArr = sentence.trim().split(" ");

  let longestWord = sentenceArr[0];

  for (let i = 0; i < sentenceArr.length; i++) {
    if (sentenceArr[i] !== "") {
      if (sentenceArr[i].length > longestWord.length) {
        longestWord = sentenceArr[i];
      }
    }
  }

  return longestWord;
}

console.log(
  longestWord("I am deeply learning backend development with Hitesh bhai"),
);

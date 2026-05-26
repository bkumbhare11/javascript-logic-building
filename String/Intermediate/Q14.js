// Find the shortest word in a sentence

function shortestWord(sentence) {
  let sentenceArr = sentence.trim().split(" ");

  console.log(sentence.trim().split(" "));

  let shortestWord = sentenceArr[0];

  for (let i = 0; i < sentenceArr.length; i++) {
    if (sentenceArr[i] !== "") {
      if (sentenceArr[i].length <= shortestWord.length) {
        shortestWord = sentenceArr[i];
      }
    }
  }

  return shortestWord;
}

console.log(
  shortestWord("  Code, create,  and  conquer  your backend dreams!  "),
);

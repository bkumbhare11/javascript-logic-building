// Chunk array into smaller arrays of size N

function chunkArray(arr, N) {
  let result = [];

  let chunk = [];
  for (let i = 0; i < arr.length; i++) {
    chunk.push(arr[i]);

    if (chunk.length === N) {
      result.push(chunk);
      chunk = [];
    }
  }

  if (chunk.length > 0) {
    result.push(chunk);
  }

  return result;
}

console.log(chunkArray([1, 2, 3, 4, 5, 6, 7, 8], 3));
console.log(chunkArray([1, 2, 3, 4, 5, 6], 5));

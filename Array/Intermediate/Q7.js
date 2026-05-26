// Rotate array left or right by K steps

let arr = [1, 2, 3, 4, 5];

let k = 18 % arr.length;
console.log(k);

for (let i = 0; i < k; i++) {
  let last = arr.pop();
  let start = arr.unshift(last);
}

console.log(arr);

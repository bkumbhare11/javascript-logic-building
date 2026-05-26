// Group array elements by a condition

let users = [
  { name: "Amit", age: 21 },
  { name: "Rahul", age: 25 },
  { name: "Sonia", age: 20 },
];

let result = users.filter((user) => user.age > 20);
console.log(result);

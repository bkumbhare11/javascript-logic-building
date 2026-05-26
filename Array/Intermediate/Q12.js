// Sort array of objects by a property

let products = [
  { name: "Laptop", price: 80000 },
  { name: "Phone", price: 30000 },
  { name: "Watch", price: 5000 },
  { name: "Headphones", price: 2000 },
];

let sortByPrice = [...products].sort((a, b) => a.price - b.price);
console.log(sortByPrice);

// Comparing by name

let sortByName = [...products].sort((a, b) => a.name.localeCompare(b.name));
console.log(sortByName);

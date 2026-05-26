// Group an array of objects by a property

let users = [
  { name: "Amit", role: "Developer" },
  { name: "Rahul", role: "Designer" },
  { name: "Sonia", role: "Developer" },
];

function groupByProperty() {
  let obj = {};

  for (let i = 0; i < users.length; i++) {
    let key = users[i].role;
    if (!obj[key]) {
      obj[key] = [];
    }
    obj[key].push(users[i]);
  }
  return obj;
}

console.log(groupByProperty(users));

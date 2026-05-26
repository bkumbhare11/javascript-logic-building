// Truncate a string after N characters (add "...")

function truncateString(str, limit) {
  let result = "";

  if (str.length <= limit) return str;

  for (let i = 0; i < limit; i++) {
    result += str[i];
  }

  return result + "...";
}

console.log(
  truncateString("MERN Stack Developer Bootcamp with Backend Mastery", 15),
);

const fs = require("fs");

const data = fs.readFileSync("input").toString().slice(0, -1).split("\n");

const seed = data[0].slice(6);
const start = Number(data[1].slice(15));
const length = Number(data[2].slice(16));

let result = seed;

let i = 1;
while (result.length < start + length) {
  const items = result.slice(i - 1, 2 * i - 1);
  result += items.split("").reverse().join("");
  i++;
}
console.log(result.slice(start - 1, length + start - 1));

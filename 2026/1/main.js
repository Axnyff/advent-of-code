const fs = require("fs");

const data = {};
fs.readFileSync("input")
  .toString()
  .slice(0, -1)
  .split("\n")
  .map(Number)
  .forEach((l) => {
    data[l] = data[l] || 0;
    data[l]++;
  });

const sorted = Object.entries(data).sort((a, b) => {
  return b[1] - a[1];
});

const sorted2 = Object.entries(data).sort((a, b) => {
  return a[1] - b[1];
});

console.log(sorted[0][0] * sorted[1][0] * sorted[2][0]);
console.log(sorted2[0][0] * sorted2[1][0] * sorted2[2][0]);

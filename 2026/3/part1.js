const fs = require("fs");

const data = fs
  .readFileSync("input")
  .toString()
  .slice(0, -1)
  .split("\n")
  .flatMap((l, y) => {
    return l.split("").flatMap((c, x) => {
      if (c === "#") {
        return [[x, y]];
      }
      return [];
    });
  });

const isSquare = ([x1, y1], [x2, y2], [x3, y3], [x4, y4]) => {
  let size = 0;
  if (x1 - x2 !== 0) {
    size = Math.abs(x1 - x2);
  }
  if (y1 - y2 !== 0) {
    size = Math.abs(x1 - x2);
  }
  const diffs = [
    x1 - x2,
    x1 - x3,
    x1 - x4,
    x2 - x3,
    x2 - x4,
    x3 - x4,
    y1 - y2,
    y1 - y3,
    y1 - y4,
    y2 - y3,
    y2 - y4,
    y3 - y4,
  ];

  return diffs.every((diff) => Math.abs(diff) === size || diff === 0);
};

let count = 0;

const items = {};
data.forEach((item) => {
  items[item.join(",")] = true;
});

const found = new Set();
for (let i = 0; i < data.length; i++) {
  for (let j = i + 1; j < data.length; j++) {
    const [x1, y1] = data[i];
    const [x2, y2] = data[j];

    if (x1 === x2) {
      const diff = Math.abs(y1 - y2);
      if (
        items[[x1 + diff, y1].join(",")] &&
        items[[x1 + diff, y2].join(",")]
      ) {
        count++;
      }
      if (
        items[[x1 - diff, y1].join(",")] &&
        items[[x1 - diff, y2].join(",")]
      ) {
        count++;
      }
    }

    if (y1 === y2) {
      const diff = Math.abs(x1 - x2);
      if (
        items[[x1, y1 + diff].join(",")] &&
        items[[x2, y1 + diff].join(",")]
      ) {
        count++;
      }
      if (
        items[[x1, y1 - diff].join(",")] &&
        items[[x2, y1 - diff].join(",")]
      ) {
        count++;
      }
    }
  }
}
console.log(count / 4);

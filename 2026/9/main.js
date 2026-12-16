const fs = require("fs");

const graph = {};
const key = (x, y) => x + "," + y;
let yMax = 0;
let xMax = 0;
const boards = fs
  .readFileSync("input")
  .toString()
  .slice(0, -1)
  .split("\n")
  .forEach((l, y) => {
    if (y > yMax) {
      yMax = y;
    }
    l.split("").forEach((c, x) => {
      graph[key(x, y)] = c;
      if (x > xMax) {
        xMax = x;
      }
    });
  });

let keepGoing = true;

/*
F
7
L
J
*/
const getLetter = (x, y) => {
  let possibles = {
    bottom: true,
    top: true,
    left: true,
    right: true,
  };
  const left = graph[key(x - 1, y)] || "#";
  const right = graph[key(x + 1, y)] || "#";
  const top = graph[key(x, y - 1)] || "#";
  const bottom = graph[key(x, y + 1)] || "#";
  if (["#", "7", "J", "|"].includes(left)) {
    possibles.left = false;
  }
  if (["#", "L", "J", "-"].includes(top)) {
    possibles.top = false;
  }
  if (["#", "F", "L", "|"].includes(right)) {
    possibles.right = false;
  }
  if (["#", "F", "7", "-"].includes(bottom)) {
    possibles.bottom = false;
  }
  if (Object.values(possibles).filter((p) => p).length === 2) {
    if (possibles.left && possibles.top) {
      return "J";
    }
    if (possibles.left && possibles.right) {
      return "-";
    }
    if (possibles.left && possibles.bottom) {
      return "7";
    }
    if (possibles.right && possibles.bottom) {
      return "F";
    }
    if (possibles.right && possibles.top) {
      return "L";
    }
    return "|";
  }
  if (possibles.bottom && possibles.top && top !== "." && bottom !== ".") {
    return "|";
  }
  if (possibles.left && possibles.right && right !== "." && left !== ".") {
    return "-";
  }
  if (possibles.left && possibles.bottom && bottom !== "." && left !== ".") {
    return "7";
  }
  if (possibles.left && possibles.top && left !== "." && top !== ".") {
    return "J";
  }
  if (possibles.right && possibles.bottom && bottom !== "." && right !== ".") {
    return "F";
  }
  if (possibles.right && possibles.top && right !== "." && top !== ".") {
    return "L";
  }
  return null;
};

const display = () => {
  for (let y = 0; y <= yMax; y++) {
    let line = "";
    for (let x = 0; x <= xMax; x++) {
      line += graph[key(x, y)];
    }
    console.log(line);
  }
  console.log("\n\n");
};

while (keepGoing) {
  keepGoing = false;
  for (let x = 0; x <= xMax; x++) {
    for (let y = 0; y <= yMax; y++) {
      if (graph[key(x, y)] === ".") {
        const letter = getLetter(x, y);
        if (letter) {
          graph[key(x, y)] = letter;
          keepGoing = true;
        }
      }
    }
  }
}

const points = {
  "|": 2,
  "-": 3,
  F: 5,
  7: 7,
  L: 11,
  J: 13,
};
const score = () => {
  let result = 0;
  for (let x = 0; x <= xMax; x++) {
    for (let y = 0; y <= yMax; y++) {
      result += (points[graph[key(x, y)]] || 0) * (x * 1000 + y + 1);
    }
  }

  return result;
};

display();
console.log(score());

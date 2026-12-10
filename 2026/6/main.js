const fs = require("fs");

const lines = fs.readFileSync("input").toString().slice(0, -1).split("\n");
const displayGrid = () => {
  for (let y = 0; y <= 40; y++) {
    let line = "";
    for (let x = 0; x <= 40; x++) {
      line += (positions[x + "," + y] || "").toString().padEnd(5, " ");
    }
    console.log(line);
  }
  console.log("\n\n\n");
};
const graph = {};

lines.forEach((raw) => {
  const [start, rawItems] = raw.split("-");
  const items = rawItems.split(",");
  items.forEach((item) => {
    graph[start] = graph[start] || [];
    graph[item] = graph[item] || [];
    graph[start].push(item);
    graph[item].push(start);
  });
});

const corners = Object.entries(graph)
  .filter(([_, nodes]) => nodes.length < 3)
  .map((l) => l[0]);

const corner = 3;

const used = new Set();

const positions = { "0,0": corners[corner] };
let item = positions["0,0"];
used.add(item);
const xDir = () => {
  let item = positions["0,0"];
  let x = 1;
  while (true) {
    let nextItem = graph[item].find(
      (next) => !used.has(next) && graph[next].length < 4,
    );
    positions[x + ",0"] = nextItem;
    item = nextItem;
    used.add(item);
    if (corners.includes(item)) {
      break;
    }
    x++;
  }
};
const yDir = () => {
  let y = 1;
  item = positions["0,0"];
  while (true) {
    let nextItem = graph[item].find(
      (next) => !used.has(next) && graph[next].length < 4,
    );
    positions["0," + y] = nextItem;
    item = nextItem;
    used.add(item);
    if (corners.includes(item)) {
      break;
    }
    y++;
  }
};
yDir();
xDir();
displayGrid();
const entries = Object.entries(graph);
for (let x = 1; x < 40; x++) {
  for (let y = 1; y < 40; y++) {
    positions[x + "," + y] = entries.find(([value, items]) => {
      return (
        !used.has(value) &&
        items.includes(positions[`${x},${y - 1}`]) &&
        items.includes(positions[`${x - 1},${y}`])
      );
    })[0];
    used.add(positions[x + "," + y]);
  }
}
displayGrid();
console.log(positions["20,20"]);

const targets = {
  1: [47, 30],
  2: [29, 59],
  3: [56, 35],
};

console.log(
  Object.entries(positions)
    .filter(([_, v]) => Number(v) < 4 || Number(v) === 2026)
    .map(([a, b]) => {
      const splitted = a.split(",").map(Number);
      if (Number(b) <= 3) {
        return [b, [splitted[0] - targets[b][0], splitted[1] - targets[b][1]]];
      }
      return [b, splitted];
    })
    .sort((a, b) => {
      return Number(a[0]) - Number(b[0]);
    }),
);

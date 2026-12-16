const fs = require("fs");

const regions = fs
  .readFileSync("input")
  .toString()
  .slice(0, -1)
  .split("\n\n")
  .map((region) => {
    const graph = new Map();
    const robots = [];
    const data = region.split("\n");
    data.forEach((l, y) => {
      l.split("").forEach((c, x) => {
        if (c === "@") {
          robots.push([x, y]);
          graph.set(x + "," + y, ".");
        } else if (c !== "#") {
          graph.set(x + "," + y, c);
        }
      });
    });
    return {
      graph,
      robots,
    };
  });

const results = regions.map((region) => {
  let result = 0;
  const graph = region.graph;
  region.robots.forEach((robot) => {
    let toExplore = new Set([robot.join(",")]);
    let explored = new Set([robot.join(",")])
    while (toExplore.size) {
      let newToExplore = new Set();
      result++;
      for (let item of toExplore) {
        explored.add(item);
        const [x, y] = item.split(",").map(Number);
        const possibles = [[x + 1, y], [x -1, y], [x, y -1], [x, y+1]]
        for (let possible of possibles) {
          if (explored.has(possible.join(","))) {
            continue;
          }
          if (!graph.has(possible.join(","))) {
            continue;
          }
          if (graph.get(possible.join(",")) === "S") {
            return;
          }
          newToExplore.add(possible.join(","));
        }
      }
      toExplore = newToExplore;
    }
  });
  return result;
});
console.log(results.reduce((a, b) => a * b));

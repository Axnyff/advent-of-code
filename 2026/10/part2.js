const fs = require("fs");

const regions = fs
  .readFileSync("test-input")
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

  const start = region.robots.map((robot) => robot.join(",")).join("_");
  let toExplore = new Set([start]);
  let explored = new Set([start]);

  while (toExplore.size) {
    let newToExplore = new Set();
    result++;
    for (let item of toExplore) {
      explored.add(item);
      const robots = item.split("_").map((raw) => raw.split(",").map(Number));

      const possibles = [
        robots.map((robot) => {
          const [x, y] = robot;
          if (graph.has(`${x + 1},${y}`)) {
            return [x + 1, y];
          }
          return [x, y];
        }),
        robots.map((robot) => {
          const [x, y] = robot;
          if (graph.has(`${x - 1},${y}`)) {
            return [x - 1, y];
          }
          return [x, y];
        }),
        robots.map((robot) => {
          const [x, y] = robot;
          if (graph.has(`${x},${y + 1}`)) {
            return [x, y + 1];
          }
          return [x, y];
        }),
        robots.map((robot) => {
          const [x, y] = robot;
          if (graph.has(`${x},${y - 1}`)) {
            console.log("GO");
            return [x, y - 1];
          }
          return [x, y];
        }),
      ];
      for (let possible of possibles) {
        if (possible.every((robot) => graph.get(robot.join(","))) === "S") {
          return;
        }
        const string = possible.map((robot) => robot.join(",")).join("_");
        if (!explored.has(string)) {
          newToExplore.add(string);
        }
      }
    }
    toExplore = newToExplore;
  }
  return result;
});
console.log(results);
console.log(results.reduce((a, b) => a * b));

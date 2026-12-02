const waypoints = ["r", "o", "y", "g", "b", "v"];
let program = require("fs").readFileSync("input").toString().slice(0, -1);

let position = 0;
let moved = 0;

program.split("").forEach((ins) => {
  const index = waypoints.indexOf(ins);
  if (index > position) {
    moved += index - position;
  } else {
    moved += 6 + index - position;
  }
  position = index;
});
console.log(moved);

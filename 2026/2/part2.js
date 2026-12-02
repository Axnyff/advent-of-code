const waypoints = ["r", "o", "y", "g", "b", "v"];
let program = require("fs").readFileSync("input").toString().slice(0, -1);
let position = 0;
let moved = 0;

let orderedProgram = program.split("").sort((a, b) => {
  if (a === "r") {
    return -1;
  }
  if (b === "r") {
    return 1;
  }
  return waypoints.indexOf(b) - waypoints.indexOf(a);
}).join("");

orderedProgram.split("").forEach((ins) => {
  const index = waypoints.indexOf(ins);
  if (index > position) {
    moved += index - position;
  } else {
    moved += 6 + index - position;
  }
  position = index;
});
console.log(moved);

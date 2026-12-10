const fs = require("fs");

const buttons = fs
  .readFileSync("input")
  .toString()
  .slice(0, -1)
  .split(" ")
  .map((raw) => {
    const s = raw.slice(1, -1);
    if (s === "oct") {
      return {
        op: "oct",
      };
    }
    if (s === "bksp") {
      return {
        op: "bksp",
      };
    }
    if (s[0] === "/") {
      return {
        op: "div",
        value: Number(s.slice(1)),
      };
    }
    if (s[0] === "*") {
      return {
        op: "mult",
        value: Number(s.slice(1)),
      };
    }
    if (s.includes("->")) {
      return {
        op: "swap",
        values: s.split("->").map(Number),
      };
    }
    return {
      op: "append",
      value: Number(s),
    };
  });

const apply = (value, button) => {
  switch (button.op) {
    case "append":
      if (value === 0) {
        return button.value;
      }
      return value * 10 + button.value;
    case "oct":
      return Number(value.toString(8));
    case "mult":
      return value * button.value;
    case "div":
      return Math.floor(value / button.value);
    case "bksp":
      return Math.floor(value / 10);
    case "swap":
      return Number(
        value.toString().replaceAll(button.values[0], button.values[1]),
      );
  }
};

let allValues = new Set();
allValues.add(0);
let values = new Set();
values.add(0);
for (let i = 0; i < 3; i++) {
  let newValues = new Set();
  for (let button of buttons) {
    for (let value of values) {
      const computed = apply(value, button);
      newValues.add(computed);
      allValues.add(computed);
    }
  }
  values = newValues;
}
console.log([...allValues].reduce((a, b) => a + b));

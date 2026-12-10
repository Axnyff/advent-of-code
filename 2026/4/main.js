const fs = require("fs");

const codes = fs.readFileSync("input").toString().slice(0, -1).split("\n");

let total = 0;
codes.forEach((code) => {
  let period = 1;
  let matching = false;
  console.log(code);
  outer: while (!matching) {
    let i = 0;
    const currentCode = code.split("");
    while (i < code.length - period) {
      const s = currentCode[i];
      const s2 = currentCode[i + period];
      if (s === "?" || s2 === "?" || s === s2) {
        if (s !== s2) {
          if (s !== "?") {
            currentCode[i + period] = s;
          } else {
            currentCode[i] = s2;
          }
        }
        i++;
      } else {
        period++;
        continue outer;
      }
    }
    matching = true;
    total += period;
    console.log(period);
  }
});
console.log(total);

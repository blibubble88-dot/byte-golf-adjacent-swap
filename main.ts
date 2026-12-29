// make.fun entry: swap every adjacent pair of characters on each line
const fs = require("fs");
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n").slice(0, -1);
const swapped = lines.map((line) => {
  const characters = Array.from(line);
  for (let index = 0; index + 1 < characters.length; index += 2) {
    const temporary = characters[index];
    characters[index] = characters[index + 1];
    characters[index + 1] = temporary;
  }
  return characters.join("");
});
fs.mkdirSync("/output", { recursive: true });
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", swapped.join("\n") + "\n");

const fs = require("node:fs/promises")

async function letItRide() {
  const input = (await fs.readFile("input.txt")).toString().trim().split("")
  let current = "r"
  let count = 0

  for (const i of input) {
    if (current == "r") {
      if (i == "r") count += 6, current = "r";
      if (i == "o") count += 1, current = "o";
      if (i == "y") count += 2, current = "y";
      if (i == "g") count += 3, current = "g";
      if (i == "b") count += 4, current = "b";
      if (i == "v") count += 5, current = "v";
    } else if (current == "o") {
      if (i == "r") count += 5, current = "r";
      if (i == "o") count += 6, current = "o";
      if (i == "y") count += 1, current = "y";
      if (i == "g") count += 2, current = "g";
      if (i == "b") count += 3, current = "b";
      if (i == "v") count += 4, current = "v";
    } else if (current == "y") {
      if (i == "r") count += 4, current = "r";
      if (i == "o") count += 5, current = "o";
      if (i == "y") count += 6, current = "y";
      if (i == "g") count += 1, current = "g";
      if (i == "b") count += 2, current = "b";
      if (i == "v") count += 3, current = "v";
    } else if (current == "g") {
      if (i == "r") count += 3, current = "r";
      if (i == "o") count += 4, current = "o";
      if (i == "y") count += 5, current = "y";
      if (i == "g") count += 6, current = "g";
      if (i == "b") count += 1, current = "b";
      if (i == "v") count += 2, current = "v";
    } else if (current == "b") {
      if (i == "r") count += 2, current = "r";
      if (i == "o") count += 3, current = "o";
      if (i == "y") count += 4, current = "y";
      if (i == "g") count += 5, current = "g";
      if (i == "b") count += 6, current = "b";
      if (i == "v") count += 1, current = "v";
    } else if (current == "v") {
      if (i == "r") count += 1, current = "r";
      if (i == "o") count += 2, current = "o";
      if (i == "y") count += 3, current = "y";
      if (i == "g") count += 4, current = "g";
      if (i == "b") count += 5, current = "b";
      if (i == "v") count += 6, current = "v";
    }
  }

  console.log(`Part 1: ${count}`)
}

async function letItRide2() {
  const input = (await fs.readFile("input.txt")).toString().trim().split("")
  let current = "r"
  let count = 0
  let order = ["r", "v", "b", "g", "y", "o"]

  input.sort((a, b) => 
	  order.indexOf(a) - order.indexOf(b));

  for (const i of input) {
    if (current == "r") {
      if (i == "r") count += 6, current = "r";
      if (i == "o") count += 1, current = "o";
      if (i == "y") count += 2, current = "y";
      if (i == "g") count += 3, current = "g";
      if (i == "b") count += 4, current = "b";
      if (i == "v") count += 5, current = "v";
    } else if (current == "o") {
      if (i == "r") count += 5, current = "r";
      if (i == "o") count += 6, current = "o";
      if (i == "y") count += 1, current = "y";
      if (i == "g") count += 2, current = "g";
      if (i == "b") count += 3, current = "b";
      if (i == "v") count += 4, current = "v";
    } else if (current == "y") {
      if (i == "r") count += 4, current = "r";
      if (i == "o") count += 5, current = "o";
      if (i == "y") count += 6, current = "y";
      if (i == "g") count += 1, current = "g";
      if (i == "b") count += 2, current = "b";
      if (i == "v") count += 3, current = "v";
    } else if (current == "g") {
      if (i == "r") count += 3, current = "r";
      if (i == "o") count += 4, current = "o";
      if (i == "y") count += 5, current = "y";
      if (i == "g") count += 6, current = "g";
      if (i == "b") count += 1, current = "b";
      if (i == "v") count += 2, current = "v";
    } else if (current == "b") {
      if (i == "r") count += 2, current = "r";
      if (i == "o") count += 3, current = "o";
      if (i == "y") count += 4, current = "y";
      if (i == "g") count += 5, current = "g";
      if (i == "b") count += 6, current = "b";
      if (i == "v") count += 1, current = "v";
    } else if (current == "v") {
      if (i == "r") count += 1, current = "r";
      if (i == "o") count += 2, current = "o";
      if (i == "y") count += 3, current = "y";
      if (i == "g") count += 4, current = "g";
      if (i == "b") count += 5, current = "b";
      if (i == "v") count += 6, current = "v";
    }
  }

  console.log(`Part 2: ${count}`)
}

letItRide()
letItRide2()
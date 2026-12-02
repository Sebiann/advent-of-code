const fs = require("node:fs/promises")

async function letItRide() {
  const input = (await fs.readFile("input.txt")).toString().trim().split("\n")
  let count = {};

  for (let i of input) {
    count[i] = (count[i] || 0) + 1
  }

  let inventory = [];
  for (var i in count) {
    inventory.push([i, count[i]]);
  }

  const inventoryHigh = inventory.toSorted((a, b) => b[1] - a[1])
  const inventoryLow = inventory.toSorted((a, b) => a[1] - b[1])

  const part1 = inventoryHigh[0][0] * inventoryHigh[1][0] * inventoryHigh[2][0]
  const part2 = inventoryLow[0][0] * inventoryLow[1][0] * inventoryLow[2][0]

  console.log(`Part 1: ${part1}`)
  console.log(`Part 2: ${part2}`)
}

letItRide()
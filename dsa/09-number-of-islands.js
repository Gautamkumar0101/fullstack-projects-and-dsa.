// Number of Islands
// Count connected groups of "1" cells in a grid (DFS).
// Time: O(rows × cols) | Space: O(rows × cols)

function numIslands(grid) {
  const g = grid.map((row) => [...row]);
  let count = 0;
  for (let r = 0; r < g.length; r++) {
    for (let c = 0; c < g[r].length; c++) {
      if (g[r][c] !== "1") continue;
      count++;
      const stack = [[r, c]];
      while (stack.length) {
        const [y, x] = stack.pop();
        if (g[y]?.[x] !== "1") continue;
        g[y][x] = "0";
        stack.push([y + 1, x], [y - 1, x], [y, x + 1], [y, x - 1]);
      }
    }
  }
  return count;
}

module.exports = numIslands;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(numIslands(["110", "010", "001"]), 2);
  assert.strictEqual(numIslands([]), 0);
  console.log("All tests passed");
}

// Climbing Stairs
// Count the ways to climb n stairs taking 1 or 2 steps.
// Time: O(n) | Space: O(1)

function climbStairs(n) {
  let a = 1, b = 1;
  for (let i = 2; i <= n; i++) [a, b] = [b, a + b];
  return b;
}

module.exports = climbStairs;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(climbStairs(1), 1);
  assert.strictEqual(climbStairs(5), 8);
  console.log("All tests passed");
}

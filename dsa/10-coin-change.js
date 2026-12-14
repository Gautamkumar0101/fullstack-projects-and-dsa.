// Coin Change
// Fewest coins needed to make an amount, or -1.
// Time: O(amount × coins) | Space: O(amount)

function coinChange(coins, amount) {
  const dp = [0, ...Array(amount).fill(Infinity)];
  for (let a = 1; a <= amount; a++)
    for (const c of coins)
      if (c <= a) dp[a] = Math.min(dp[a], dp[a - c] + 1);
  return dp[amount] === Infinity ? -1 : dp[amount];
}

module.exports = coinChange;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(coinChange([1, 2, 5], 11), 3);
  assert.strictEqual(coinChange([2], 3), -1);
  console.log("All tests passed");
}

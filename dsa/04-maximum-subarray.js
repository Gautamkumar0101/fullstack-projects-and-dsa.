// Maximum Subarray
// Largest sum of a contiguous, non-empty subarray (Kadane).
// Time: O(n) | Space: O(1)

function maxSubArray(nums) {
  let current = nums[0], best = nums[0];
  for (let i = 1; i < nums.length; i++) {
    current = Math.max(nums[i], current + nums[i]);
    best = Math.max(best, current);
  }
  return best;
}

module.exports = maxSubArray;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(maxSubArray([-2, 1, -3, 4, -1, 2, 1, -5, 4]), 6);
  assert.strictEqual(maxSubArray([-3, -1]), -1);
  console.log("All tests passed");
}

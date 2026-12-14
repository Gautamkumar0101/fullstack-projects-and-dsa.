// Two Sum
// Return indices of two numbers that add up to target.
// Time: O(n) | Space: O(n)

function twoSum(nums, target) {
  const seen = new Map();
  for (let i = 0; i < nums.length; i++) {
    if (seen.has(target - nums[i])) return [seen.get(target - nums[i]), i];
    seen.set(nums[i], i);
  }
  return [];
}

module.exports = twoSum;

if (require.main === module) {
  const assert = require("assert");
  assert.deepStrictEqual(twoSum([2, 7, 11, 15], 9), [0, 1]);
  assert.deepStrictEqual(twoSum([3, 3], 6), [0, 1]);
  console.log("All tests passed");
}

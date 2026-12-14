// Binary Search
// Find a target in a sorted array.
// Time: O(log n) | Space: O(1)

function search(nums, target) {
  let lo = 0, hi = nums.length - 1;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (nums[mid] === target) return mid;
    if (nums[mid] < target) lo = mid + 1;
    else hi = mid - 1;
  }
  return -1;
}

module.exports = search;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(search([1, 3, 5, 7], 7), 3);
  assert.strictEqual(search([1, 3], 2), -1);
  console.log("All tests passed");
}

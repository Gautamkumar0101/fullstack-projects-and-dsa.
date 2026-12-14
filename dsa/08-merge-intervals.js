// Merge Intervals
// Merge all overlapping intervals.
// Time: O(n log n) | Space: O(n)

function merge(intervals) {
  const out = [];
  for (const [start, end] of [...intervals].sort((a, b) => a[0] - b[0])) {
    const last = out[out.length - 1];
    if (last && start <= last[1]) last[1] = Math.max(last[1], end);
    else out.push([start, end]);
  }
  return out;
}

module.exports = merge;

if (require.main === module) {
  const assert = require("assert");
  assert.deepStrictEqual(merge([[8, 10], [1, 3], [2, 6]]), [[1, 6], [8, 10]]);
  console.log("All tests passed");
}

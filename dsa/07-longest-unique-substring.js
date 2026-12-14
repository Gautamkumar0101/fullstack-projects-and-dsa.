// Longest Substring Without Repeating Characters
// Sliding window over the string.
// Time: O(n) | Space: O(n)

function longestUnique(s) {
  const last = new Map();
  let start = 0, best = 0;
  for (let i = 0; i < s.length; i++) {
    if (last.has(s[i])) start = Math.max(start, last.get(s[i]) + 1);
    last.set(s[i], i);
    best = Math.max(best, i - start + 1);
  }
  return best;
}

module.exports = longestUnique;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(longestUnique("abcabcbb"), 3);
  assert.strictEqual(longestUnique("abba"), 2);
  assert.strictEqual(longestUnique(""), 0);
  console.log("All tests passed");
}

// Valid Parentheses
// Check that brackets are balanced and properly nested.
// Time: O(n) | Space: O(n)

function isValid(s) {
  const pairs = { ")": "(", "]": "[", "}": "{" };
  const stack = [];
  for (const c of s) {
    if (!(c in pairs)) stack.push(c);
    else if (stack.pop() !== pairs[c]) return false;
  }
  return stack.length === 0;
}

module.exports = isValid;

if (require.main === module) {
  const assert = require("assert");
  assert.strictEqual(isValid("{[()]}"), true);
  assert.strictEqual(isValid("(]"), false);
  assert.strictEqual(isValid("("), false);
  console.log("All tests passed");
}

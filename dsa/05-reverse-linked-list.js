// Reverse Linked List
// Reverse a singly linked list of { val, next } nodes.
// Time: O(n) | Space: O(1)

function reverseList(head) {
  let prev = null;
  while (head) {
    const next = head.next;
    head.next = prev;
    prev = head;
    head = next;
  }
  return prev;
}

module.exports = reverseList;

if (require.main === module) {
  const assert = require("assert");
  const r = reverseList({ val: 1, next: { val: 2, next: null } });
  assert.deepStrictEqual([r.val, r.next.val, r.next.next], [2, 1, null]);
  console.log("All tests passed");
}

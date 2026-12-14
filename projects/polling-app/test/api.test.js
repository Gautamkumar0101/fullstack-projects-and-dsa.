const test = require("node:test");
const assert = require("node:assert");
const createApp = require("../backend/server");

test("API works end to end", async (t) => {
  const server = createApp().listen(0);
  t.after(() => server.close());
  const base = `http://localhost:${server.address().port}`;
  const call = (url, method = "GET", body) =>
    fetch(base + url, {
      method,
      redirect: "manual",
      headers: { "Content-Type": "application/json" },
      body: body && JSON.stringify(body),
    });

  assert.strictEqual((await call("/api/polls", "POST", { question: "Q", options: ["a"] })).status, 400);
  await call("/api/polls", "POST", { question: "Q", options: ["a", "b"] });
  const poll = await (await call("/api/polls/1/vote", "POST", { option: 1 })).json();
  assert.strictEqual(poll.options[1].votes, 1);
  assert.strictEqual((await call("/api/polls/1/vote", "POST", { option: 9 })).status, 404);
});

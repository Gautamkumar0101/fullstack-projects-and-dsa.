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

  assert.strictEqual((await call("/api/todos", "POST", { title: "" })).status, 400);
  assert.strictEqual((await call("/api/todos", "POST", { title: "Learn" })).status, 201);
  assert.strictEqual((await (await call("/api/todos/1", "PATCH")).json()).done, true);
  assert.strictEqual((await call("/api/todos/1", "DELETE")).status, 204);
  assert.deepStrictEqual(await (await call("/api/todos")).json(), []);
});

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

  assert.strictEqual((await call("/api/expenses", "POST", { label: "x", amount: -1 })).status, 400);
  await call("/api/expenses", "POST", { label: "Tea", amount: 0.1 });
  await call("/api/expenses", "POST", { label: "Bus", amount: 0.2 });
  assert.strictEqual((await (await call("/api/expenses")).json()).total, 0.3);
  assert.strictEqual((await call("/api/expenses/1", "DELETE")).status, 204);
});

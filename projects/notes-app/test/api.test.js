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

  await call("/api/notes", "POST", { title: "DSA", body: "arrays" });
  assert.strictEqual((await (await call("/api/notes?q=ARRAY")).json()).length, 1);
  assert.strictEqual((await (await call("/api/notes?q=zzz")).json()).length, 0);
  assert.strictEqual((await call("/api/notes/1", "DELETE")).status, 204);
  assert.strictEqual((await call("/api/notes/1", "DELETE")).status, 404);
});

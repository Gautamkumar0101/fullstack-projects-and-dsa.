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

  assert.strictEqual((await call("/api/links", "POST", { url: "javascript:alert(1)" })).status, 400);
  const link = await (await call("/api/links", "POST", { url: "https://example.com" })).json();
  const res = await call(`/s/${link.code}`);
  assert.strictEqual(res.status, 302);
  assert.strictEqual(res.headers.get("location"), "https://example.com/");
});

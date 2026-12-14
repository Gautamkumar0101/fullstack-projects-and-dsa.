const path = require("path");
const express = require("express");
const createStore = require("./store");

function createApp(file) {
  const app = express();
  const store = createStore(file);
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../frontend")));

  app.get("/api/links", (req, res) => res.json(store.items));

  app.post("/api/links", (req, res) => {
    let url;
    try {
      url = new URL(req.body.url);
    } catch {
      return res.status(400).json({ error: "Invalid URL" });
    }
    if (!["http:", "https:"].includes(url.protocol))
      return res.status(400).json({ error: "Only http and https links are allowed" });
    const id = store.nextId();
    const link = { id, code: id.toString(36), url: url.href, clicks: 0 };
    store.items.push(link);
    store.save();
    res.status(201).json(link);
  });

  app.get("/s/:code", (req, res) => {
    const link = store.items.find((x) => x.code === req.params.code);
    if (!link) return res.status(404).json({ error: "Not found" });
    link.clicks++;
    store.save();
    res.redirect(link.url);
  });

  return app;
}

if (require.main === module) {
  const port = process.env.PORT || 3000;
  createApp(path.join(__dirname, "data.json")).listen(port, () =>
    console.log(`Running on http://localhost:${port}`)
  );
}

module.exports = createApp;

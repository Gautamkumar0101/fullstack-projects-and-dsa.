const path = require("path");
const express = require("express");
const createStore = require("./store");

function createApp(file) {
  const app = express();
  const store = createStore(file);
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../frontend")));

  app.get("/api/notes", (req, res) => {
    const q = String(req.query.q || "").toLowerCase();
    res.json(store.items.filter((n) => `${n.title} ${n.body}`.toLowerCase().includes(q)));
  });

  app.post("/api/notes", (req, res) => {
    const title = String(req.body.title || "").trim();
    const body = String(req.body.body || "").trim();
    if (!title) return res.status(400).json({ error: "Title is required" });
    const note = { id: store.nextId(), title, body };
    store.items.push(note);
    store.save();
    res.status(201).json(note);
  });

  app.delete("/api/notes/:id", (req, res) => {
    const i = store.items.findIndex((x) => x.id === Number(req.params.id));
    if (i < 0) return res.status(404).json({ error: "Not found" });
    store.items.splice(i, 1);
    store.save();
    res.status(204).end();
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

const path = require("path");
const express = require("express");
const createStore = require("./store");

function createApp(file) {
  const app = express();
  const store = createStore(file);
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../frontend")));

  app.get("/api/todos", (req, res) => res.json(store.items));

  app.post("/api/todos", (req, res) => {
    const title = String(req.body.title || "").trim();
    if (!title) return res.status(400).json({ error: "Title is required" });
    const todo = { id: store.nextId(), title, done: false };
    store.items.push(todo);
    store.save();
    res.status(201).json(todo);
  });

  app.patch("/api/todos/:id", (req, res) => {
    const todo = store.items.find((x) => x.id === Number(req.params.id));
    if (!todo) return res.status(404).json({ error: "Not found" });
    todo.done = !todo.done;
    store.save();
    res.json(todo);
  });

  app.delete("/api/todos/:id", (req, res) => {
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

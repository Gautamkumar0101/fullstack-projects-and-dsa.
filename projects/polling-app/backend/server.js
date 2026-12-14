const path = require("path");
const express = require("express");
const createStore = require("./store");

function createApp(file) {
  const app = express();
  const store = createStore(file);
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../frontend")));

  app.get("/api/polls", (req, res) => res.json(store.items));

  app.post("/api/polls", (req, res) => {
    const question = String(req.body.question || "").trim();
    const options = (Array.isArray(req.body.options) ? req.body.options : [])
      .map((o) => String(o).trim()).filter(Boolean);
    if (!question || options.length < 2)
      return res.status(400).json({ error: "A question and two options are required" });
    const poll = { id: store.nextId(), question, options: options.map((text) => ({ text, votes: 0 })) };
    store.items.push(poll);
    store.save();
    res.status(201).json(poll);
  });

  app.post("/api/polls/:id/vote", (req, res) => {
    const poll = store.items.find((x) => x.id === Number(req.params.id));
    const option = poll && poll.options[req.body.option];
    if (!option) return res.status(404).json({ error: "Not found" });
    option.votes++;
    store.save();
    res.json(poll);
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

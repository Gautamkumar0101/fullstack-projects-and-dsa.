const path = require("path");
const express = require("express");
const createStore = require("./store");

function createApp(file) {
  const app = express();
  const store = createStore(file);
  app.use(express.json());
  app.use(express.static(path.join(__dirname, "../frontend")));

  app.get("/api/expenses", (req, res) => {
    const paise = store.items.reduce((sum, e) => sum + Math.round(e.amount * 100), 0);
    res.json({ expenses: store.items, total: paise / 100 });
  });

  app.post("/api/expenses", (req, res) => {
    const label = String(req.body.label || "").trim();
    const amount = Number(req.body.amount);
    if (!label || !Number.isFinite(amount) || amount <= 0)
      return res.status(400).json({ error: "Enter a label and a positive amount" });
    const expense = { id: store.nextId(), label, amount };
    store.items.push(expense);
    store.save();
    res.status(201).json(expense);
  });

  app.delete("/api/expenses/:id", (req, res) => {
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

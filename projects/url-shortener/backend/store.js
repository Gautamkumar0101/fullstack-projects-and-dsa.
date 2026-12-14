const fs = require("fs");

// Small JSON-file store so data survives a server restart.
module.exports = function createStore(file) {
  const items = file && fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, "utf8")) : [];
  const save = () => file && fs.writeFileSync(file, JSON.stringify(items, null, 2));
  return { items, save, nextId: () => items.reduce((m, i) => Math.max(m, i.id), 0) + 1 };
};

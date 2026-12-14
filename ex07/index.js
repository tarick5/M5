import express from "express";
const app = express();
app.use(express.json());
let nextId = 3;
let items = [
  { id: 1, name: "Caderno" },
  { id: 2, name: "Caneta" },
];
app.get("/api/items", (req, res) => res.json(items));
app.get("/api/items/:id", (req, res) => {
  const item = items.find((x) => x.id === Number(req.params.id));
  return item
    ? res.json(item)
    : res.status(404).json({ error: "Registo não encontrado." });
});
app.post("/api/items", (req, res) => {
  const name = String(req.body?.name || "").trim();
  if (!name)
    return res.status(400).json({ error: "O campo name é obrigatório." });
  const item = { id: nextId++, name };
  items.push(item);
  res.status(201).json(item);
});
app.put("/api/items/:id", (req, res) => {
  const item = items.find((x) => x.id === Number(req.params.id)),
    name = String(req.body?.name || "").trim();
  if (!item) return res.status(404).json({ error: "Registo não encontrado." });
  if (!name)
    return res.status(400).json({ error: "O campo name é obrigatório." });
  item.name = name;
  res.json(item);
});
app.patch("/api/items/:id", (req, res) => {
  const item = items.find((x) => x.id === Number(req.params.id));
  if (!item) return res.status(404).json({ error: "Registo não encontrado." });
  if (typeof req.body?.name === "string" && req.body.name.trim())
    item.name = req.body.name.trim();
  res.json(item);
});
app.delete("/api/items/:id", (req, res) => {
  const before = items.length;
  items = items.filter((x) => x.id !== Number(req.params.id));
  return items.length === before
    ? res.status(404).json({ error: "Registo não encontrado." })
    : res.status(204).end();
});
app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("API CRUD pronta."),
);

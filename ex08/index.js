import express from "express";
const app = express();
app.use(express.json());
app.use((req, res, next) => {
  console.log(`${new Date().toISOString()} ${req.method} ${req.url}`);
  next();
});
function simulatedAuth(req, res, next) {
  if (req.get("x-demo-user") !== "aluno")
    return res
      .status(401)
      .json({ error: "Autenticação de demonstração necessária." });
  req.user = { name: "aluno" };
  next();
}
function validateNote(req, res, next) {
  const text = typeof req.body?.text === "string" ? req.body.text.trim() : "";
  if (text.length < 2)
    return res
      .status(400)
      .json({ error: "A nota deve ter pelo menos dois caracteres." });
  req.body.text = text;
  next();
}
app.post("/api/notes", simulatedAuth, validateNote, (req, res) =>
  res
    .status(201)
    .json({ id: Date.now(), text: req.body.text, createdBy: req.user.name }),
);
app.get("/api/health", (req, res) => res.json({ status: "ok" }));
app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("Middleware demonstrativo pronto."),
);

import express from "express";
const app = express();
app.use(express.json());
app.get("/api/status", (req, res) =>
  res.status(200).json({ status: "online", module: "M05", exercise: "ex05" }),
);
app.get("/api/hello", (req, res) =>
  res.status(200).json({ message: "Olá, Express!" }),
);
app.use((req, res) => res.status(404).json({ error: "Rota não encontrada." }));
const port = Number(process.env.PORT) || 3000;
app.listen(port, () => console.log(`API em http://localhost:${port}`));

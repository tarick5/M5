import express from "express";
const app = express();
app.use(express.json());
const books = [
  { id: 1, title: "JavaScript Essencial", author: "Ana Silva" },
  { id: 2, title: "CSS Moderno", author: "Rui Costa" },
];
app.get("/api/books", (req, res) => {
  const q = String(req.query.q || "").toLowerCase();
  res.json(
    books.filter((b) => `${b.title} ${b.author}`.toLowerCase().includes(q)),
  );
});
app.get("/api/books/:id", (req, res) => {
  const book = books.find((b) => b.id === Number(req.params.id));
  if (!book) return res.status(404).json({ error: "Livro não encontrado." });
  res.json(book);
});
app.use((req, res) => res.status(404).json({ error: "Rota não encontrada." }));
app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("API de livros pronta."),
);

import express from "express";
import pg from "pg";
const { Pool } = pg;
const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl: process.env.PGSSL === "true" ? { rejectUnauthorized: true } : undefined,
});
const app = express();
app.use(express.json());
app.get("/api/books", async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT id,title,author_id,category_id,published_year FROM books ORDER BY id",
    );
    res.json(result.rows);
  } catch (e) {
    next(e);
  }
});
app.get("/api/books/:id", async (req, res, next) => {
  try {
    const result = await pool.query(
      "SELECT id,title,author_id,category_id,published_year FROM books WHERE id = $1",
      [req.params.id],
    );
    if (!result.rowCount)
      return res.status(404).json({ error: "Livro não encontrado." });
    res.json(result.rows[0]);
  } catch (e) {
    next(e);
  }
});
app.post("/api/books", async (req, res, next) => {
  const { title, authorId, categoryId, publishedYear } = req.body || {};
  if (
    typeof title !== "string" ||
    !title.trim() ||
    !Number.isSafeInteger(authorId) ||
    authorId < 1 ||
    !Number.isSafeInteger(categoryId) ||
    categoryId < 1 ||
    (publishedYear != null && !Number.isInteger(publishedYear))
  )
    return res
      .status(400)
      .json({
        error:
          "Indica title, authorId, categoryId e um ano de publicação válido.",
      });
  try {
    const result = await pool.query(
      "INSERT INTO books (title,author_id,category_id,published_year) VALUES ($1,$2,$3,$4) RETURNING *",
      [title.trim(), authorId, categoryId, publishedYear ?? null],
    );
    res.status(201).json(result.rows[0]);
  } catch (e) {
    next(e);
  }
});
app.use((err, req, res, next) => {
  console.error(err);
  res.status(500).json({ error: "Erro interno da API." });
});
const server = app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("API SQL pronta."),
);
async function shutdown() {
  server.close(async () => {
    await pool.end();
    process.exit(0);
  });
}
process.on("SIGINT", shutdown);
process.on("SIGTERM", shutdown);

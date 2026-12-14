import express from "express";
import { randomBytes, scrypt as scryptCallback } from "node:crypto";
import { promisify } from "node:util";
const scrypt = promisify(scryptCallback),
  app = express();
app.use(express.json());
const users = [];
app.post("/api/users", async (req, res, next) => {
  try {
    const username = String(req.body?.username || "").trim(),
      email = String(req.body?.email || "")
        .trim()
        .toLowerCase(),
      password = String(req.body?.password || "");
    if (
      username.length < 2 ||
      !/^\S+@\S+\.\S+$/.test(email) ||
      password.length < 8
    )
      return res
        .status(400)
        .json({
          error:
            "Indica username, email válido e palavra-passe com pelo menos 8 caracteres.",
        });
    if (users.some((u) => u.email === email))
      return res.status(409).json({ error: "Email já registado." });
    const salt = randomBytes(16).toString("hex"),
      hash = await scrypt(password, salt, 64);
    const user = {
      id: users.length + 1,
      username,
      email,
      salt,
      hash: hash.toString("hex"),
    };
    users.push(user);
    res.status(201).json({ id: user.id, username, email });
  } catch (e) {
    next(e);
  }
});
app.use((e, req, res, next) => {
  console.error(e);
  res.status(500).json({ error: "Erro interno." });
});
app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("API de registo pronta."),
);

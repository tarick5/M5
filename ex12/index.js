import express from "express";
import {
  randomBytes,
  scrypt as scryptCallback,
  timingSafeEqual,
} from "node:crypto";
import { promisify } from "node:util";
const scrypt = promisify(scryptCallback),
  app = express();
app.use(express.json());
const users = new Map();
async function passwordHash(password, salt) {
  return (await scrypt(password, salt, 64)).toString("hex");
}
app.post("/api/auth/register", async (req, res, next) => {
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
            "Dados inválidos: confirma username, email e palavra-passe (mínimo 8 caracteres).",
        });
    if (users.has(email))
      return res.status(409).json({ error: "Email já registado." });
    const salt = randomBytes(16).toString("hex");
    users.set(email, {
      username,
      email,
      salt,
      hash: await passwordHash(password, salt),
    });
    res.status(201).json({ message: "Conta criada.", username, email });
  } catch (e) {
    next(e);
  }
});
app.post("/api/auth/login", async (req, res, next) => {
  try {
    const email = String(req.body?.email || "")
        .trim()
        .toLowerCase(),
      password = String(req.body?.password || ""),
      user = users.get(email);
    if (!user)
      return res
        .status(401)
        .json({ error: "Email ou palavra-passe incorretos." });
    const candidate = Buffer.from(
        await passwordHash(password, user.salt),
        "hex",
      ),
      expected = Buffer.from(user.hash, "hex");
    if (
      candidate.length !== expected.length ||
      !timingSafeEqual(candidate, expected)
    )
      return res
        .status(401)
        .json({ error: "Email ou palavra-passe incorretos." });
    res.json({
      message: "Autenticação bem-sucedida.",
      user: { username: user.username, email: user.email },
    });
  } catch (e) {
    next(e);
  }
});
app.use((e, req, res, next) => {
  console.error(e);
  res.status(500).json({ error: "Erro interno." });
});
app.listen(Number(process.env.PORT) || 3000, () =>
  console.log("API de autenticação pronta."),
);

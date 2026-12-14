import { createServer } from "node:http";
const server = createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");
  res.setHeader("content-type", "application/json; charset=utf-8");
  if (req.method === "GET" && url.pathname === "/") {
    res.writeHead(200);
    res.end(JSON.stringify({ message: "Servidor HTTP nativo Node.js" }));
    return;
  }
  if (req.method === "GET" && url.pathname === "/api/time") {
    res.writeHead(200);
    res.end(JSON.stringify({ time: new Date().toISOString() }));
    return;
  }
  if (req.method === "POST" && url.pathname === "/api/echo") {
    let body = "";
    for await (const chunk of req) body += chunk;
    try {
      const data = JSON.parse(body);
      res.writeHead(200);
      res.end(JSON.stringify({ received: data }));
    } catch {
      res.writeHead(400);
      res.end(JSON.stringify({ error: "JSON inválido." }));
    }
    return;
  }
  res.writeHead(404);
  res.end(JSON.stringify({ error: "Rota não encontrada." }));
});
const port = Number(process.env.PORT) || 3000;
server.listen(port, () => console.log(`Servidor em http://localhost:${port}`));

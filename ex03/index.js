import { readFile, writeFile } from "node:fs/promises";
const file = new URL("./data.json", import.meta.url);
async function load() {
  try {
    return JSON.parse(await readFile(file, "utf8"));
  } catch (e) {
    if (e.code === "ENOENT") return [];
    throw e;
  }
}
async function save(items) {
  await writeFile(file, JSON.stringify(items, null, 2) + "\n");
}
const [action, ...args] = process.argv.slice(2);
try {
  const items = await load();
  if (action === "add") {
    const name = args.join(" ").trim();
    if (!name) throw Error("Uso: node index.js add <nome>");
    items.push({ id: Date.now(), name });
    await save(items);
    console.log("Registo adicionado.");
  } else if (action === "list") console.log(JSON.stringify(items, null, 2));
  else if (action === "search") {
    const term = args.join(" ").toLowerCase();
    console.log(
      JSON.stringify(
        items.filter((x) => x.name.toLowerCase().includes(term)),
        null,
        2,
      ),
    );
  } else if (action === "update") {
    const [id, ...name] = args;
    const item = items.find((x) => x.id === Number(id));
    if (!item || !name.length)
      throw Error("Uso: node index.js update <id> <nome>");
    item.name = name.join(" ");
    await save(items);
    console.log("Registo atualizado.");
  } else if (action === "remove") {
    const id = Number(args[0]),
      remaining = items.filter((x) => x.id !== id);
    if (remaining.length === items.length) throw Error("ID não encontrado.");
    await save(remaining);
    console.log("Registo removido.");
  } else throw Error("Ações: add, list, search, update, remove.");
} catch (e) {
  console.error(e.message);
  process.exitCode = 1;
}

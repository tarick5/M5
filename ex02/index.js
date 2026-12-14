import { readFile, writeFile, rm } from "node:fs/promises";
import { resolve } from "node:path";
const [action, ...args] = process.argv.slice(2);
const file = resolve(process.cwd(), "notes.json");
async function run() {
  if (action === "read" || action === "list") {
    try {
      console.log(await readFile(file, "utf8"));
    } catch (e) {
      if (e.code === "ENOENT") console.log("[]");
      else throw e;
    }
  } else if (action === "write") {
    if (!args.length) throw Error("Indica o texto a escrever.");
    await writeFile(file, JSON.stringify({ text: args.join(" ") }, null, 2));
    console.log("Ficheiro escrito.");
  } else if (action === "update") {
    if (!args.length) throw Error("Indica o novo texto.");
    await writeFile(file, JSON.stringify({ text: args.join(" ") }, null, 2));
    console.log("Ficheiro atualizado.");
  } else if (action === "delete") {
    try {
      await rm(file);
      console.log("Ficheiro eliminado.");
    } catch (e) {
      if (e.code === "ENOENT")
        console.log("Não existia ficheiro para eliminar.");
      else throw e;
    }
  } else throw Error("Uso: node index.js read|write|update|delete [texto]");
}
run().catch((e) => {
  console.error(e.message);
  process.exitCode = 1;
});

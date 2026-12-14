const name = process.argv[2]?.trim();
if (!name) {
  console.error("Uso: node index.js <nome>");
  process.exitCode = 1;
} else console.log(`Olá, ${name}! Bem-vindo ao Node.js.`);

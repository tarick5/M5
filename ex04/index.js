import express from 'express';

const app = express();
const port = process.env.PORT || 3000;
let proximoId = 3;
let notas = [
    { id: 1, texto: 'Explorar middleware em Express.', fixa: true },
    { id: 2, texto: 'Criar testes para os endpoints.', fixa: false }
];

app.use(express.json());

app.get('/api/notas', (requisicao, resposta) => resposta.json([...notas].sort((a, b) => Number(b.fixa) - Number(a.fixa))));

app.post('/api/notas', (requisicao, resposta) => {
    const texto = requisicao.body?.texto?.trim();
    if (!texto || texto.length < 3) return resposta.status(400).json({ erro: 'A nota deve ter pelo menos 3 caracteres.' });
    const nota = { id: proximoId++, texto, fixa: false };
    notas = [...notas, nota];
    return resposta.status(201).json(nota);
});

app.patch('/api/notas/:id', (requisicao, resposta) => {
    const id = Number(requisicao.params.id);
    const indice = notas.findIndex((nota) => nota.id === id);
    if (indice === -1) return resposta.status(404).json({ erro: 'Nota não encontrada.' });
    const anterior = notas[indice];
    const texto = typeof requisicao.body?.texto === 'string' ? requisicao.body.texto.trim() : anterior.texto;
    if (texto.length < 3) return resposta.status(400).json({ erro: 'A nota deve ter pelo menos 3 caracteres.' });
    const atualizada = { ...anterior, texto, fixa: typeof requisicao.body?.fixa === 'boolean' ? requisicao.body.fixa : anterior.fixa };
    notas = notas.map((nota) => nota.id === id ? atualizada : nota);
    return resposta.json(atualizada);
});

app.delete('/api/notas/:id', (requisicao, resposta) => {
    const id = Number(requisicao.params.id);
    if (!notas.some((nota) => nota.id === id)) return resposta.status(404).json({ erro: 'Nota não encontrada.' });
    notas = notas.filter((nota) => nota.id !== id);
    return resposta.status(204).send();
});

app.listen(port, () => console.log(`API de notas em http://localhost:${port}/api/notas`));

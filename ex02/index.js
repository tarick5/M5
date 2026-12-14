import express from 'express';

const app = express();
const port = process.env.PORT || 3000;
let proximoId = 3;
let tarefas = [
    { id: 1, titulo: 'Rever rotas Express', concluida: true },
    { id: 2, titulo: 'Testar a API REST', concluida: false }
];

app.use(express.json());

app.get('/api/tarefas', (requisicao, resposta) => resposta.json(tarefas));

app.get('/api/tarefas/:id', (requisicao, resposta) => {
    const tarefa = tarefas.find((item) => item.id === Number(requisicao.params.id));
    if (!tarefa) return resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    return resposta.json(tarefa);
});

app.post('/api/tarefas', (requisicao, resposta) => {
    const titulo = requisicao.body?.titulo?.trim();
    if (!titulo) return resposta.status(400).json({ erro: 'O campo titulo é obrigatório.' });
    const tarefa = { id: proximoId++, titulo, concluida: false };
    tarefas = [...tarefas, tarefa];
    return resposta.status(201).json(tarefa);
});

app.patch('/api/tarefas/:id', (requisicao, resposta) => {
    const id = Number(requisicao.params.id);
    const indice = tarefas.findIndex((item) => item.id === id);
    if (indice === -1) return resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    const anterior = tarefas[indice];
    const titulo = typeof requisicao.body?.titulo === 'string' ? requisicao.body.titulo.trim() : anterior.titulo;
    if (!titulo) return resposta.status(400).json({ erro: 'O título não pode ficar vazio.' });
    const atualizada = { ...anterior, titulo, concluida: typeof requisicao.body?.concluida === 'boolean' ? requisicao.body.concluida : anterior.concluida };
    tarefas = tarefas.map((item) => item.id === id ? atualizada : item);
    return resposta.json(atualizada);
});

app.delete('/api/tarefas/:id', (requisicao, resposta) => {
    const id = Number(requisicao.params.id);
    const existe = tarefas.some((item) => item.id === id);
    if (!existe) return resposta.status(404).json({ erro: 'Tarefa não encontrada.' });
    tarefas = tarefas.filter((item) => item.id !== id);
    return resposta.status(204).send();
});

app.listen(port, () => console.log(`API de tarefas em http://localhost:${port}/api/tarefas`));

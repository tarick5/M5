import express from 'express';

const app = express();
const port = process.env.PORT || 3000;
let proximoId = 3;
let mensagens = [
    { id: 1, autor: 'Leonor', texto: 'Boa sessão de estudo a todos!' },
    { id: 2, autor: 'Rui', texto: 'Hoje pratiquei as rotas do Express.' }
];

app.use(express.json());
app.use(express.static('public'));

app.get('/api/mensagens', (requisicao, resposta) => resposta.json(mensagens));

app.post('/api/mensagens', (requisicao, resposta) => {
    const autor = requisicao.body?.autor?.trim();
    const texto = requisicao.body?.texto?.trim();
    if (!autor || !texto) return resposta.status(400).json({ erro: 'Autor e mensagem são obrigatórios.' });
    const mensagem = { id: proximoId++, autor: autor.slice(0, 40), texto: texto.slice(0, 240) };
    mensagens = [mensagem, ...mensagens];
    return resposta.status(201).json(mensagem);
});

app.listen(port, () => console.log(`Mural disponível em http://localhost:${port}`));

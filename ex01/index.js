import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

app.use((requisicao, resposta, seguinte) => {
    console.log(`${new Date().toISOString()} ${requisicao.method} ${requisicao.url}`);
    seguinte();
});

app.get('/', (requisicao, resposta) => {
    resposta.type('html').send('<h1>Olá, Express!</h1><p>O servidor do exercício 01 está a funcionar.</p><p><a href="/sobre">Sobre</a> · <a href="/api/status">Estado da API</a></p>');
});

app.get('/sobre', (requisicao, resposta) => {
    resposta.type('html').send('<h1>Sobre este exercício</h1><p>Exemplo inicial de rotas e middleware com Express.</p>');
});

app.get('/api/status', (requisicao, resposta) => {
    resposta.json({ estado: 'online', modulo: 'M05', exercicio: 'ex01' });
});

app.use((requisicao, resposta) => {
    resposta.status(404).json({ erro: 'Rota não encontrada.' });
});

app.listen(port, () => console.log(`Servidor disponível em http://localhost:${port}`));

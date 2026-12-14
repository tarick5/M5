import express from 'express';

const app = express();
const port = process.env.PORT || 3000;

function classificar(imc) {
    if (imc < 18.5) return 'Abaixo do peso';
    if (imc < 25) return 'Peso normal';
    if (imc < 30) return 'Excesso de peso';
    return 'Obesidade';
}

app.get('/', (requisicao, resposta) => {
    resposta.type('html').send('<h1>Calculadora de IMC</h1><p>Use <code>/api/imc?peso=70&altura=1.75</code> para calcular.</p>');
});

app.get('/api/imc', (requisicao, resposta) => {
    const peso = Number(requisicao.query.peso);
    const altura = Number(requisicao.query.altura);
    if (!Number.isFinite(peso) || !Number.isFinite(altura) || peso <= 0 || altura <= 0) {
        return resposta.status(400).json({ erro: 'Indique peso e altura válidos. Exemplo: ?peso=70&altura=1.75' });
    }
    const imc = peso / (altura ** 2);
    return resposta.json({ peso, altura, imc: Number(imc.toFixed(1)), classificacao: classificar(imc) });
});

app.listen(port, () => console.log(`Calculadora em http://localhost:${port}`));

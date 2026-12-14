const formulario = document.querySelector('#formulario');
const mural = document.querySelector('#mural');
const erro = document.querySelector('#erro');

function criarMensagem(mensagem) {
    const artigo = document.createElement('article');
    const titulo = document.createElement('h2');
    const texto = document.createElement('p');
    titulo.textContent = mensagem.autor;
    texto.textContent = mensagem.texto;
    artigo.append(titulo, texto);
    return artigo;
}

async function carregarMensagens() {
    const resposta = await fetch('/api/mensagens');
    const mensagens = await resposta.json();
    mural.replaceChildren(...mensagens.map(criarMensagem));
}

formulario.addEventListener('submit', async (evento) => {
    evento.preventDefault();
    erro.textContent = '';
    const dados = { autor: document.querySelector('#autor').value, texto: document.querySelector('#texto').value };
    const resposta = await fetch('/api/mensagens', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(dados) });
    if (!resposta.ok) { erro.textContent = 'Não foi possível publicar a mensagem.'; return; }
    formulario.reset();
    carregarMensagens();
});

carregarMensagens();

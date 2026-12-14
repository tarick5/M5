Trabalho realizado por: _Américo Tomás_, número mecanográfico **13439**. Unidade Curricular: **Programação Web**. Data: **14/12/2026**.

# M05 — Node.js e Express

## Exercícios realizados (12)

| Exercício     | Tema                   | Conteúdos principais                                         |
| ------------- | ---------------------- | ------------------------------------------------------------ |
| [ex01](ex01/) | First Node Program     | Argumentos da linha de comandos.                             |
| [ex02](ex02/) | File System            | Leitura, escrita, atualização e remoção de ficheiros.        |
| [ex03](ex03/) | JSON Data Manager      | CRUD de registos persistidos em JSON.                        |
| [ex04](ex04/) | HTTP Server            | Servidor HTTP nativo com rotas, métodos e códigos de estado. |
| [ex05](ex05/) | First Express API      | Endpoints GET, JSON, status codes e health.                  |
| [ex06](ex06/) | Routes and Parameters  | API de livros com ID e pesquisa por query.                   |
| [ex07](ex07/) | CRUD API               | Operações GET, POST, PUT, PATCH e DELETE.                    |
| [ex08](ex08/) | Middleware             | Logging, autenticação simulada e validação.                  |
| [ex09](ex09/) | Database               | Schema SQL de livros, autores e categorias.                  |
| [ex10](ex10/) | Node Base de Dados SQL | Express, pool PostgreSQL e queries parametrizadas.           |
| [ex11](ex11/) | User Registration      | Validação e hashing de palavra-passe com `scrypt`.           |
| [ex12](ex12/) | Login                  | Registo e autenticação com mensagens consistentes.           |

## Como executar ou visualizar

Nos exercícios com `package.json`, execute `npm install` e `npm start`. Os exercícios 01–04 usam APIs nativas do Node.js. No ex09, aplique `schema.sql` e, se quiser, `seed.sql` numa base SQLite. O ex10 requer PostgreSQL; defina `DATABASE_URL` e `PGSSL` conforme o exemplo em [ex10/.env.example](ex10/.env.example) antes de iniciar. Os dados dos exercícios 11 e 12 ficam apenas em memória e são perdidos ao reiniciar o servidor.

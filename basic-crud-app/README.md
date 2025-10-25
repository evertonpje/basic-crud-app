# Basic CRUD App (Node.js + Express)

Projeto de exemplo: backend em Node.js/Express com armazenamento simples em `data.json` e frontend estático que consome a API via fetch.

Como rodar

1. Instale dependências (na pasta do projeto):

```powershell
cd "C:\Users\evert\OneDrive\Documentos\Faculdade\Projeto\Api\basic-crud-app"
npm install
```

2. Inicie o servidor:

```powershell
npm run start
```

3. Abra no navegador:

http://localhost:3000

APIs

- GET  /api/items        -> listar itens
- POST /api/items        -> adicionar { name }
- PUT  /api/items/:idx   -> atualizar { name, completed, ... }
- DELETE /api/items/:idx -> remover

Notas

- Dados são persistidos em `backend/data.json` (arquivo simples). Isso é apenas para exemplo — em produção use um banco.
- Para desenvolvimento com reload, instale `nodemon` globalmente e rode `npm run dev`.

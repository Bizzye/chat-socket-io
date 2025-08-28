# Express TypeScript Boilerplate

Boilerplate do Express com TypeScript, estrutura de pastas organizada e rotas de teste funcionais.

## 📁 Estrutura do Projeto

```
src/
├── controllers/     # Controladores das rotas
├── middleware/      # Middlewares customizados
├── routes/         # Definição das rotas
├── types/          # Definições de tipos TypeScript
└── index.ts        # Ponto de entrada da aplicação
```

## 🚀 Instalação

```bash
npm install
```

## 📝 Scripts

- `npm run dev` - Inicia o servidor em modo de desenvolvimento com nodemon e ts-node
- `npm run build` - Compila o TypeScript para JavaScript
- `npm run build:watch` - Compila o TypeScript em modo watch
- `npm start` - Inicia o servidor com o código compilado

## 🛠️ Endpoints de Teste

### Health Check
- `GET /health` - Verifica se o servidor está funcionando

### Rotas de Teste
- `GET /api/test` - Rota de teste simples
- `POST /api/test` - Teste de rota POST com body
- `GET /api/test/:id` - Teste de rota com parâmetros

## 📋 Exemplo de Uso

### GET /api/test
```bash
curl http://localhost:3000/api/test
```

### POST /api/test
```bash
curl -X POST http://localhost:3000/api/test \
  -H "Content-Type: application/json" \
  -d '{"name": "Teste", "message": "Olá mundo!"}'
```

### GET /api/test/123
```bash
curl http://localhost:3000/api/test/123
```

## 🔧 Tecnologias

- **Express** - Framework web para Node.js
- **TypeScript** - Superset tipado do JavaScript
- **CORS** - Middleware para Cross-Origin Resource Sharing
- **Nodemon** - Monitor de arquivos para desenvolvimento
- **ts-node** - Executor TypeScript para Node.js

## 🌐 Porta

O servidor roda na porta 3000 por padrão, ou na porta definida pela variável de ambiente `PORT`.

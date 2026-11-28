<<<<<<< HEAD
# Sistema de Gestão de Fazenda

Sistema web de gestão de fazenda com back-end REST (Node.js + Express + PostgreSQL) e front-end (React + Vite + TypeScript).

## Escopo (conforme prompt_implementacao.md)

1. Cadastro de usuário e login
2. Criar, atribuir e notificar tarefas (fazendeiro)
3. Cadastro mínimo de funcionário pelo fazendeiro

## Estrutura

```
fazenda/
├── schema.sql                  # Esquema SQL (aplicado no Supabase/PostgreSQL)
├── README.md                   # Este arquivo
├── docs/
│   └── fluxo.md                # Fluxos, diagramas Mermaid e rastreabilidade
├── backend/                    # API REST (porta 3000)
│   ├── .env
│   ├── .env.example
│   ├── package.json
│   ├── tsconfig.json
│   └── src/
│       ├── server.ts
│       ├── config/db.ts
│       ├── middlewares/auth.ts
│       ├── models/index.ts
│       ├── types/express.d.ts
│       ├── controllers/*.ts
│       ├── services/*.ts
│       ├── repositories/*.ts
│       └── routes/*.ts
└── frontend/                   # App React (porta 5173)
    ├── package.json
    ├── vite.config.ts
    ├── tsconfig.json
    └── src/
        ├── api/client.ts
        ├── App.tsx
        ├── types/
        └── pages/
            ├── Login.tsx
            ├── Cadastro.tsx
            ├── DashboardFazendeiro.tsx
            ├── NovaTarefa.tsx
            └── DashboardEmConstrucao.tsx
```

## Stack

- **Back-end:** Node.js 20+, TypeScript, Express, `pg` (sem ORM), `bcrypt`, `jsonwebtoken`, `zod`, `cors`, `dotenv`
- **Front-end:** Vite + React + TypeScript, `fetch` nativo, `react-router-dom`, CSS inline

## Rodar localmente

### Back-end

```bash
cd backend
npm install
cp .env.example .env   # ajuste DATABASE_URL, JWT_SECRET e PORT se necessário
npm run dev            # ou npm start
```

O servidor escuta na porta 3000 e expõe a API com prefixo `/api`.

### Front-end

```bash
cd frontend
npm install
npm run dev
```

O Vite escuta na porta 5173 e proxiga `/api` para `http://localhost:3000`.

## Banco de dados

O arquivo `schema.sql` na raiz cria as tabelas `usuarios`, `fazendas`, `funcionarios`, `tarefas`, `notificacoes`, as funções `cadastrar_usuario`, `cadastrar_funcionario`, `criar_tarefa` e as views `vw_funcionarios_fazenda` e `vw_tarefas_detalhe`. Aplica com:

```bash
psql -U postgres -d fazenda -f schema.sql
```

## Rotas da API (prefixo /api)

| Método | Rota | Descrição | Autenticação |
|--------|------|-----------|--------------|
| POST | `/api/auth/cadastro` | Cadastro de usuário | Não |
| POST | `/api/auth/login` | Login | Não |
| GET | `/api/auth/me` | Dados do usuário logado | Bearer token |
| POST | `/api/tarefas` | Criar tarefa | Fazendeiro |
| GET | `/api/tarefas` | Listar tarefas do criador | Qualquer usuário autenticado |
| POST | `/api/funcionarios` | Cadastrar funcionário | Fazendeiro |
| GET | `/api/funcionarios` | Listar funcionários da fazenda | Qualquer usuário autenticado |
| GET | `/api/notificacoes` | Listar notificações do usuário | Qualquer usuário autenticado |

## Autenticação

Login retorna um JWT. O cliente armazena em `localStorage` (chave `token`) e envia no header `Authorization: Bearer <token>`. Rotas protegidas validam o token via middleware `autenticar`.

## Documentação adicional

- `docs/fluxo.md` — diagramas de sequência (Mermaid), fluxo de autenticação e tabela de rastreabilidade vs `prompt_implementacao.md`.
- Coleção de testes manuais com `curl` — veja `docs/fluxo.md` ou o arquivo de testes.
=======
Membros do Grupo: Vinícius Kondo, Nicolas Tiradentes, João Gabriel e Lucas Lali
>>>>>>> e7b59860467b0e32d229b65ef015fa0d6b06242d

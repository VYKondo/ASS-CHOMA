# Prompt para o modelo de IA

Copie tudo abaixo da linha e envie ao modelo, anexando o arquivo `schema.sql`.

---

## Papel
Você é um engenheiro de software sênior. Implemente, em **TypeScript básico** (sem decorators, sem ORMs, sem frameworks de DI), um sistema web de gestão de fazenda com **front-end, API REST e banco PostgreSQL**. Escreva código simples, legível e comentado em português, pensado para ser explicado em uma apresentação acadêmica.

## Escopo (somente isto)
1. **Cadastro de usuário e login** (RN-001, RN-009, RF-001, RF-002).
2. **Único caso de uso de negócio: "Criar, atribuir e notificar tarefas"** (RN-003, RF-005, RF-006), executado pelo perfil **Fazendeiro**.
3. Apoio mínimo: **cadastro de funcionário pelo Fazendeiro** (RN-002, RF-004), necessário para ter a quem atribuir tarefas.

Não implemente: relatórios, estoque, financeiro, administração do sistema.

## Banco de dados
Use o `schema.sql` anexo **sem alterá-lo**. Ele já contém tabelas (`usuarios`, `fazendas`, `funcionarios`, `tarefas`, `notificacoes`), triggers que aplicam RN-002/RN-003/RF-006, as funções `cadastrar_usuario`, `cadastrar_funcionario`, `criar_tarefa` e as views `vw_funcionarios_fazenda` e `vw_tarefas_detalhe`. A API deve **chamar essas funções** via SQL parametrizado.

## Stack obrigatória
- **Back-end:** Node.js 20+, TypeScript, Express, `pg` (driver, sem ORM), `bcrypt`, `jsonwebtoken`, `zod`, `cors`, `dotenv`.
- **Front-end:** Vite + React + TypeScript (componentes funcionais, `useState`/`useEffect`, `fetch` nativo, CSS simples). Sem bibliotecas de UI.
- Estrutura monorepo com duas pastas: `backend/` e `frontend/`.

## Estrutura esperada
```
fazenda/
├── database/schema.sql
├── backend/
│   ├── src/
│   │   ├── server.ts
│   │   ├── config/db.ts
│   │   ├── middlewares/auth.ts        # valida JWT + exige perfil
│   │   ├── models/                    # interfaces TS (Usuario, Tarefa, Notificacao...)
│   │   ├── repositories/              # SQL puro com pg
│   │   ├── services/                  # regras de negócio
│   │   ├── controllers/               # camada HTTP
│   │   └── routes/
│   ├── .env.example
│   ├── package.json
│   └── tsconfig.json
└── frontend/
    └── src/
        ├── api/client.ts              # funções fetch para a API
        ├── pages/ (Cadastro, Login, DashboardFazendeiro, NovaTarefa)
        ├── components/
        └── App.tsx
```
Mantenha a separação **controller → service → repository**; é isso que será mostrado no diagrama de classes.

## Endpoints da API (prefixo `/api`)
| Método | Rota | Perfil | Descrição |
|---|---|---|---|
| POST | `/auth/cadastro` | público | Cria usuário (`nome`, `email`, `senha`, `perfil`, `nomeFazenda?`). Hash com bcrypt (10 rounds). |
| POST | `/auth/login` | público | Valida credenciais, bloqueia usuário inativo, devolve `{ token, usuario: { id, nome, perfil } }`. JWT expira em 8h. |
| GET | `/auth/me` | autenticado | Retorna usuário logado e o dashboard correspondente ao perfil (RF-002). |
| POST | `/funcionarios` | fazendeiro | Cadastra funcionário (`nome`, `email`, `senha`, `cargo?`, `telefone?`) via `cadastrar_funcionario`. |
| GET | `/funcionarios` | fazendeiro | Lista `vw_funcionarios_fazenda` do fazendeiro logado. |
| POST | `/tarefas` | fazendeiro | Cria e atribui tarefa (`titulo`, `descricao`, `prazo`, `responsavelId`) via `criar_tarefa`. A notificação é gerada pelo trigger. Retorna `201` com a tarefa e a notificação gerada. |
| GET | `/tarefas` | fazendeiro | Lista tarefas criadas pelo fazendeiro (`vw_tarefas_detalhe`). |
| GET | `/notificacoes` | autenticado | Lista notificações do usuário logado. |

### Regras e validações
- Validar todo corpo de requisição com **zod** (e-mail válido, senha ≥ 8 caracteres, título obrigatório, prazo `YYYY-MM-DD` não passado, `responsavelId` inteiro positivo).
- `POST /tarefas` e `/funcionarios`: middleware que exige JWT válido **e** `perfil === 'fazendeiro'`; caso contrário, `403` (RNF-001: 100% dos acessos indevidos bloqueados).
- O `criadorId` vem **sempre do token**, nunca do corpo da requisição.
- Mapear erros do PostgreSQL para HTTP: `23505` (e-mail duplicado) → `409`; `42501` (insufficient_privilege) → `403`; `23514` (check_violation) → `422` com a mensagem da exceção; demais → `500` com mensagem genérica.
- Queries sempre **parametrizadas** (`$1, $2...`). Nunca concatenar strings SQL.
- Nunca retornar `senha_hash`.
- Mensagem de login inválido genérica ("Credenciais inválidas") para não revelar se o e-mail existe.
- CORS liberado apenas para `http://localhost:5173`.

## Front-end
- **Cadastro / Login:** formulários com feedback de erro; token salvo em `localStorage`; após login, redirecionar conforme o perfil (neste escopo, só o dashboard do Fazendeiro; demais perfis veem uma página "Dashboard em construção").
- **Dashboard do Fazendeiro:** lista de tarefas (título, responsável, prazo, status), botão "Nova tarefa", seção de notificações e botão "Cadastrar funcionário".
- **Nova tarefa:** campos título, descrição, prazo e `<select>` de funcionários (carregado de `GET /funcionarios`). Ao enviar, chamar `POST /tarefas` e exibir mensagem "Tarefa criada e funcionário notificado". Tratar erros da API exibindo a mensagem retornada.
- Todas as chamadas HTTP concentradas em `src/api/client.ts` (para ser mostrado na apresentação como "o trecho que envia a requisição ao back-end").

## Entregáveis
1. Código completo de todos os arquivos, um bloco por arquivo, com o caminho como título.
2. `.env.example` (`PORT`, `DATABASE_URL`, `JWT_SECRET`).
3. `README.md` com passo a passo de execução.
4. Arquivo `docs/fluxo.md` com:
   - diagrama de sequência em **Mermaid** do caso de uso "Criar, atribuir e notificar tarefas" (Fazendeiro → Interface → API → Service → Repository → PostgreSQL → trigger de notificação → resposta);
   - diagrama de classes em **Mermaid** (Controller, Service, Repository, Models usados no caso de uso);
   - tabela de rastreabilidade: RN/RF/RNF → arquivo/função que implementa → como verificar.
5. Coleção de testes manuais com `curl` para: cadastro de fazendeiro, login, cadastro de funcionário, criação de tarefa, tentativa de criação por funcionário (esperado `403`), atribuição a funcionário inexistente (esperado `422`).

## Critérios de aceite
- Fazendeiro cadastra-se, faz login e cai no seu dashboard.
- Fazendeiro cadastra funcionário e cria tarefa atribuída a ele; o status inicial é `pendente`; uma linha é criada em `notificacoes` para o funcionário.
- Funcionário logado **não** consegue criar tarefa (403) e consegue listar suas notificações.
- Tarefa com prazo no passado, título vazio ou responsável inexistente é rejeitada com mensagem clara.
- `npm run build` compila back-end e front-end sem erros e sem uso de `any` explícito.
- Código pequeno, sem abstrações desnecessárias.

## Formato da resposta
Primeiro liste a árvore de arquivos; depois entregue cada arquivo completo; por fim, a seção "Como executar" e "Como demonstrar o caso de uso na apresentação" (roteiro de 5 passos).

---

# Comandos de terminal para build do projeto

## 0. Pré-requisitos
```bash
node -v        # >= 20
npm -v
psql --version # PostgreSQL >= 14
```

## 1. Banco de dados
```bash
# criar o banco (ajuste o usuário se necessário)
createdb -U postgres fazenda

# aplicar o esquema (tabelas, triggers, funções, views e seed)
psql -U postgres -d fazenda -f database/schema.sql

# conferir
psql -U postgres -d fazenda -c "\dt"
psql -U postgres -d fazenda -c "SELECT * FROM vw_tarefas_detalhe;"
psql -U postgres -d fazenda -c "SELECT * FROM notificacoes;"
```

## 2. Estrutura e back-end
```bash
mkdir -p fazenda/database && cd fazenda
cp /caminho/do/schema.sql database/schema.sql

mkdir backend && cd backend
npm init -y

# dependências de execução
npm install express pg bcrypt jsonwebtoken zod cors dotenv

# dependências de desenvolvimento
npm install -D typescript ts-node-dev @types/node @types/express @types/pg \
  @types/bcrypt @types/jsonwebtoken @types/cors

# configuração do TypeScript
npx tsc --init --rootDir src --outDir dist --strict true --esModuleInterop true \
  --target es2020 --module commonjs --resolveJsonModule true --skipLibCheck true

mkdir -p src/{config,middlewares,models,repositories,services,controllers,routes}
cp .env.example .env   # preencher DATABASE_URL e JWT_SECRET
```

Scripts a incluir no `backend/package.json`:
```json
"scripts": {
  "dev": "ts-node-dev --respawn --transpile-only src/server.ts",
  "build": "tsc",
  "start": "node dist/server.js"
}
```

```bash
npm run build   # compila para dist/
npm run dev     # desenvolvimento (http://localhost:3333)
npm start       # executa o build
```

## 3. Front-end
```bash
cd ..   # volta para fazenda/
npm create vite@latest frontend -- --template react-ts
cd frontend
npm install
npm run dev     # http://localhost:5173
npm run build   # gera frontend/dist
npm run preview # testa o build de produção
```

## 4. Testes manuais rápidos (API no ar)
```bash
# cadastro do fazendeiro
curl -X POST http://localhost:3333/api/auth/cadastro -H "Content-Type: application/json" \
  -d '{"nome":"Ana","email":"ana@fazenda.com","senha":"Senha@123","perfil":"fazendeiro","nomeFazenda":"Sítio Aurora"}'

# login (copie o token retornado)
curl -X POST http://localhost:3333/api/auth/login -H "Content-Type: application/json" \
  -d '{"email":"joao@fazenda.com","senha":"Senha@123"}'

# criar tarefa (substitua TOKEN e o responsavelId pelo id de um funcionário)
curl -X POST http://localhost:3333/api/tarefas -H "Content-Type: application/json" \
  -H "Authorization: Bearer TOKEN" \
  -d '{"titulo":"Ordenha","descricao":"Ordenha da manhã","prazo":"2026-12-10","responsavelId":2}'
```

## 5. Git (para a entrega com Jira/GitHub)
```bash
git init
git checkout -b feature/TASK-006-criar-atribuir-tarefa
git add .
git commit -m "TASK-006: criar, atribuir e notificar tarefas"
git remote add origin <url-do-repositorio>
git push -u origin feature/TASK-006-criar-atribuir-tarefa
```

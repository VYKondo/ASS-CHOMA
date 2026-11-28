# Fluxo do Sistema — Fazenda

Documenta os fluxos principais, diagramas Mermaid e a tabela de rastreabilidade contra o `prompt_implementacao.md`.

## 1. Fluxo de cadastro e login (RF-001, RF-002)

```mermaid
sequenceDiagram
    participant U as Usuário (frontend)
    participant F as Frontend (React)
    participant A as API (Express /api/auth)
    participant B as Banco (PostgreSQL)

    U->>F: preenche cadastro (nome, email, senha, perfil)
    F->>A: POST /auth/cadastro { corpo }
    A->>B: SELECT cadastrar_usuario(...)
    B-->>A: usuário criado (sem senha_hash)
    A-->>F: 201 { id, nome, email, perfil }

    U->>F: preenche login (email, senha)
    F->>A: POST /auth/login { email, senha }
    A->>B: SELECT usuarios WHERE email = ...
    A->>A: compara senha (bcrypt)
    A-->>F: 200 { token, usuario }
    F->>F: armazena token em localStorage
```

Regras:
- RN-001: um único perfil por usuário (enum `perfil_acesso`).
- Senha nunca é gravada em texto puro; a API grava o hash (bcrypt, 10 rounds).
- JWT expira em 8h; payload contém `sub` (id), `email`, `perfil` e `fazenda_id`.

## 2. Fluxo de cadastro de funcionário (RF-004, RN-002)

```mermaid
sequenceDiagram
    participant Fz as Fazendeiro
    participant UI as Frontend (NovaTarefa / Dashboard)
    participant A as API (Express /api/funcionarios)
    participant B as Banco (PostgreSQL)

    Fz->>UI: preenche funcionário (nome, email, senha, cargo)
    UI->>A: POST /api/funcionarios { dados } (Bearer token)
    A->>A: autenticar + exigirFazendeiro
    A->>B: SELECT cadastrar_funcionario(...)
    B-->>A: funcionário criado
    A-->>UI: 201 { id, mensagem }
```

O fazendeiro só pode cadastrar funcionários vinculados à sua fazenda (`fazenda_id` do token).

## 3. Fluxo de criar, atribuir e notificar tarefas (RF-005, RF-006, RN-003)

```mermaid
sequenceDiagram
    participant Fz as Fazendeiro
    participant UI as Frontend (NovaTarefa)
    participant A as API (Express /api/tarefas)
    participant B as Banco (PostgreSQL)

    Fz->>UI: preenche tarefa (título, descrição, prazo, responsável)
    UI->>A: POST /api/tarefas { título, descricao, prazo, responsavel_id } (Bearer)
    A->>A: autenticar + exigirFazendeiro
    A->>B: SELECT criar_tarefa(criador_id, ...)
    B->>B: trigger aplica RN-003 / RF-006 (status, validações)
    B-->>A: tarefa criada
    B->>B: trigger insere notificação para o responsável
    A-->>UI: 201 { id, mensagem }
    UI-->>Fz: "Tarefa criada com sucesso"
```

O responsável recebe automaticamente uma notificação (disparada por trigger no banco).

## 4. Listagens (RF-005, RF-006)

```mermaid
sequenceDiagram
    participant U as Usuário autenticado
    participant UI as Frontend (Dashboard)
    participant A as API (/api/tarefas, /api/funcionarios, /api/notificacoes)
    participant B as Banco (PostgreSQL)

    U->>UI: abre dashboard
    UI->>A: GET /api/tarefas (Bearer)
    UI->>A: GET /api/notificacoes (Bearer)
    [se fazendeiro] UI->>A: GET /api/funcionarios (Bearer)
    A->>B: SELECT por usuário / fazenda
    B-->>A: dados
    A-->>UI: JSON
    UI-->>U: exibe tarefas, notificações e funcionários
```

## 5. Tabela de rastreabilidade vs prompt_implementacao.md

| Requisito / Regra | Descrição | Onde está implementado | Status |
|-------------------|-----------|------------------------|--------|
| RF-001 | Cadastro de usuário | `POST /api/auth/cadastro` | Implementado |
| RF-002 | Login com JWT | `POST /api/auth/login` | Implementado |
| RF-004 | Cadastro de funcionário pelo fazendeiro | `POST /api/funcionarios` | Implementado |
| RF-005 | Criar tarefa | `POST /api/tarefas` | Implementado |
| RF-006 | Atribuir e notificar tarefa | `POST /api/tarefas` + trigger de notificação | Implementado |
| RN-001 | Um único perfil por usuário | `usuarios.perfil` (enum) + validação | Implementado |
| RN-002 | Funcionário vinculado à fazenda | `cadastrar_funcionario` + `fazenda_id` | Implementado |
| RN-003 | Tarefa exige responsável válido | `criar_tarefa` + trigger | Implementado |
| RN-009 | Autenticação via JWT | middleware `autenticar` | Implementado |
| RNF-001 | API REST com prefixo /api | `server.ts` monta rotas em `/api/*` | Implementado |
| RNF-005 | Senhas com hash (bcrypt) | `auth.service` / `funcionario.controller` | Implementado |

## 6. Arquitetura de camadas

```
Routes  ->  Controllers  ->  Services  ->  Repositories  ->  pg (SQL)
```

- `routes/*.ts`: definem endpoints e middlewares (autenticação/autorização).
- `controllers/*.ts`: leem `req.body`, `req.usuario`, retornam respostas HTTP.
- `services/*.ts`: lógica de negócio, chamam repositories.
- `repositories/*.ts`: SQL parametrizado com `pg`, chamam funções do banco (`cadastrar_usuario`, `cadastrar_funcionario`, `criar_tarefa`) e views (`vw_funcionarios_fazenda`, `vw_tarefas_detalhe`).
- `models/index.ts`: interfaces TypeScript (sem `any`).
- `middlewares/auth.ts`: valida JWT e anexa `req.usuario`; `exigirFazendeiro` restringe a fazendeiros.

## 7. Variáveis de ambiente (backend/.env)

```
PORT=3000
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/fazenda
JWT_SECRET=sua_chave_secreta_aqui_mude_em_producao
```

## 8. Proxy do Vite (frontend/vite.config.ts)

`/api` é proxyado para `http://localhost:3000`, então o frontend chama `API_BASE = '/api'` e o Vite encaminha para o back-end.

# Coleção de testes manuais — curl

Todos os endpoints usam o prefixo `/api`. O back-end escuta em `http://localhost:3000`.

## Pré-requisitos

- Banco `fazenda` criado e `schema.sql` aplicado.
- Back-end rodando (`npm run dev` ou `npm start` na pasta `backend/`).
- `JWT_SECRET` configurado no `.env`.

---

## 1. Cadastro de usuário (fazendeiro)

```bash
curl -X POST http://localhost:3000/api/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{
    "nome": "Joao Fazendeiro",
    "email": "fazendeiro@fazenda.com",
    "senha": "senha123",
    "perfil": "fazendeiro",
    "nome_fazenda": "Fazenda Modelo"
  }'
```

Resposta esperada (201): `{ id, nome, email, perfil }` (sem `senha_hash`).

E-mail duplicado → 409.

## 2. Login

```bash
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "fazendeiro@fazenda.com",
    "senha": "senha123"
  }'
```

Resposta esperada (200): `{ token, usuario }`.

Guarde o valor de `token` para usar nas requisições autenticadas:

```bash
export TOKEN="<cole_o_token_aqui>"
```

## 3. Dados do usuário logado (requer token)

```bash
curl -X GET http://localhost:3000/api/auth/me \
  -H "Authorization: Bearer $TOKEN"
```

Resposta esperada (200): dados do usuário (sem senha). Sem token → 401.

## 4. Cadastrar funcionário (apenas fazendeiro)

```bash
curl -X POST http://localhost:3000/api/funcionarios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "nome": "Maria Funcionaria",
    "email": "maria@fazenda.com",
    "senha": "senha123",
    "cargo": "Tratorista",
    "telefone": "11999999999"
  }'
```

Resposta esperada (201): `{ id, mensagem }`. Não-fazendeiro → 403. E-mail duplicado → 409.

## 5. Listar funcionários

```bash
curl -X GET http://localhost:3000/api/funcionarios \
  -H "Authorization: Bearer $TOKEN"
```

Resposta esperada (200): lista de funcionários da fazenda do fazendeiro logado.

## 6. Criar tarefa (apenas fazendeiro)

```bash
curl -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{
    "titulo": "Revisar cerca do norte",
    "descricao": "Verificar arames e postes da cerca norte.",
    "prazo": "2026-12-10",
    "responsavel_id": 2
  }'
```

Resposta esperada (201): `{ id, mensagem }`. Prazo inválido → 422. Não-fazendeiro → 403.

O responsável recebe automaticamente uma notificação (disparada por trigger no banco).

## 7. Listar tarefas

```bash
curl -X GET http://localhost:3000/api/tarefas \
  -H "Authorization: Bearer $TOKEN"
```

Resposta esperada (200): lista de tarefas criadas pelo usuário logado.

## 8. Listar notificações

```bash
curl -X GET http://localhost:3000/api/notificacoes \
  -H "Authorization: Bearer $TOKEN"
```

Resposta esperada (200): lista de notificações do usuário logado.

---

## Fluxo completo rápido (copiar e colar)

```bash
# 1. Cadastra fazendeiro
curl -s -X POST http://localhost:3000/api/auth/cadastro \
  -H "Content-Type: application/json" \
  -d '{"nome":"Fazendeiro Teste","email":"teste@fazenda.com","senha":"123456","perfil":"fazendeiro"}'

# 2. Login e extrai token (exige jq)
export TOKEN=$(curl -s -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"teste@fazenda.com","senha":"123456"}' | jq -r .token)

# 3. Cadastra funcionário
curl -s -X POST http://localhost:3000/api/funcionarios \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"nome":"Func Teste","email":"func@fazenda.com","senha":"123456","cargo":"Auxiliar"}'

# 4. Lista funcionários (pega o funcionario_id do responsável)
curl -s -X GET http://localhost:3000/api/funcionarios \
  -H "Authorization: Bearer $TOKEN"

# 5. Cria tarefa (substitua <ID> pelo funcionario_id obtido acima)
curl -s -X POST http://localhost:3000/api/tarefas \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer $TOKEN" \
  -d '{"titulo":"Tarede teste","descricao":"desc","prazo":"2026-12-20","responsavel_id":<ID>}'

# 6. Lista tarefas e notificações
curl -s -X GET http://localhost:3000/api/tarefas -H "Authorization: Bearer $TOKEN"
curl -s -X GET http://localhost:3000/api/notificacoes -H "Authorization: Bearer $TOKEN"
```

# desafio-cicd — API de Lembretes

[![CI](https://github.com/jkymie/desafio-cicd/actions/workflows/ci.yml/badge.svg)](https://github.com/jkymie/desafio-cicd/actions/workflows/ci.yml)

API pequena em NestJS usada para praticar um pipeline de CI/CD completo: todo pull request é testado e todo merge na `main` vira deploy automático.

Os dados ficam em memória (não há banco): reiniciar a aplicação apaga os lembretes.

## Rotas

| Rota                    | O que faz                                                               |
| ----------------------- | ----------------------------------------------------------------------- |
| `GET /health`           | Retorna `{"status": "ok"}`.                                             |
| `GET /version`          | Retorna `{"sha": "..."}` com o commit em produção (variável `GIT_SHA`). |
| `GET /lembretes`        | Lista os lembretes.                                                     |
| `POST /lembretes`       | Cria um lembrete. Corpo: `{"titulo": "...", "data": "AAAA-MM-DD"}`.     |
| `DELETE /lembretes/:id` | Remove um lembrete. Devolve `204`, ou `404` se o id não existir.        |

Regras do `POST /lembretes`: `titulo` é obrigatório e tem até 100 caracteres; `data` precisa estar no formato `AAAA-MM-DD` e ser uma data que existe. Campos fora disso são rejeitados. Dado inválido devolve `400`.

## Como rodar localmente

Pré-requisito: [Node.js 22](https://nodejs.org/) ou mais novo (o CI e a imagem Docker usam o 22).

```bash
# 1. instalar as dependências
npm ci

# 2. subir em modo desenvolvimento (recarrega ao salvar)
npm run start:dev
```

A API sobe em `http://localhost:3000`. Para usar outra porta, defina `PORT`:

```bash
PORT=8080 npm run start:dev
```

Testando na mão:

```bash
curl http://localhost:3000/health

curl -X POST http://localhost:3000/lembretes \
  -H "Content-Type: application/json" \
  -d '{"titulo": "Dentista", "data": "2026-12-20"}'

curl http://localhost:3000/lembretes
```

### Rodando como em produção

```bash
npm run build
GIT_SHA=$(git rev-parse --short HEAD) node dist/main.js
```

## Testes e qualidade

| Comando                | O que faz                                                                 |
| ---------------------- | ------------------------------------------------------------------------- |
| `npm test`             | Testes unitários (Jest).                                                  |
| `npm run test:cov`     | Testes unitários com cobertura. Falha se a cobertura ficar abaixo de 80%. |
| `npm run test:e2e`     | Testes e2e das rotas HTTP (Jest + supertest).                             |
| `npm run lint`         | ESLint. Use `npm run lint:fix` para corrigir o que for automático.        |
| `npm run format:check` | Confere a formatação com Prettier. Use `npm run format` para formatar.    |
| `npm run build`        | Compila o TypeScript para `dist/`.                                        |

## Estrutura

```text
src/
├── main.ts                  # sobe a aplicação na porta PORT
├── setup-app.ts             # ValidationPipe global (usado também nos testes e2e)
├── app.module.ts
├── health/
│   └── health.controller.ts # GET /health e GET /version
└── lembretes/
    ├── lembretes.module.ts
    ├── lembretes.controller.ts
    ├── lembretes.service.ts # regras e armazenamento em memória
    ├── lembrete.entity.ts
    └── dto/create-lembrete.dto.ts
test/
└── app.e2e-spec.ts          # testes e2e das rotas
```

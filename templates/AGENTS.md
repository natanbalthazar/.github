# <Nome do app>

<Uma frase: o que o app faz e para quem.>

## Stack

- Node 26 (LTS), pnpm 10, TypeScript
- <framework / banco / ORM / onde roda>

## Comandos

| Para quê | Comando |
|---|---|
| Rodar local | `pnpm dev` |
| Lint | `pnpm lint` |
| Tipos | `pnpm typecheck` |
| Arquitetura | `pnpm arch` |
| Testes | `pnpm test` |
| Build | `pnpm build` |

Antes de dizer que terminou: rode lint, typecheck, arch e test. Se algum falhar, diga qual e mostre a saída.

## Arquitetura

<Camadas e o que cada pasta pode importar. As regras que a máquina confere estão em `.dependency-cruiser.cjs`.>

## Arquivos sensíveis: só com pedido explícito do dono

Não altere sem que o pedido diga exatamente isso:

- Migrações e schema do banco (`migrations/`, `*.sql`, `schema.ts`, `prisma/`, `drizzle/`)
- Autenticação, sessão, tokens e permissões
- `.github/workflows/`, `Dockerfile`, infra e deploy
- `.env*` e qualquer segredo (nunca leia valores para a conversa)
- Dependências novas em `package.json` ou mudança no lockfile

## Regras de trabalho

- Escopo fechado: mude só o que o pedido precisa. Nada de refatorar ou comentar código vizinho.
- Bug: ache a causa e corrija onde todos os chamadores passam; junte um teste que falharia antes.
- Dependência nova só com motivo escrito e sem alternativa na plataforma ou no que já está instalado.
- Commits em Conventional Commits (`feat:`, `fix:`, `refactor:`…), em português no texto.
- Regras de código: skill `clean-code`. PR: skill `pr-architect`.

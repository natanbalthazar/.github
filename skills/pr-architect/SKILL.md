---
name: pr-architect
description: Prepara e abre um PR de uma vez — classifica o tipo, roda os gates, faz a auto-revisão e escreve a descrição. Use quando pedirem "abre o PR", "prepara o PR", "manda pra review" ou "/pr-architect".
---

# PR architect

Siga na ordem. Se qualquer gate falhar ou for pulado, o PR abre como **rascunho** e a descrição diz qual e por quê.

## 1. Pré-checagem

- `git status`: árvore limpa (nada fora do commit). Se houver, pergunte o que fazer.
- Branch não é `main`. Há commits à frente da `main` (`git log main..HEAD`).
- `git fetch` e confira se precisa de rebase na `main`.

## 2. Tipo do PR

Classifique pelo **diff**, não pelo nome da branch: `feat`, `fix`, `refactor`, `perf`, `test`, `docs`, `chore`, `ci`.
Título: `tipo(escopo): resumo em português, minúsculo, sem ponto`.

## 3. Gates do tipo

| Tipo | Exige |
|---|---|
| `fix` | Causa raiz explicada e teste que falhava antes da correção |
| `feat` | Teste do comportamento novo |
| `refactor` | Nenhum teste alterado (comportamento igual) |
| `perf` | Número antes e depois, com como foi medido |
| `ci` | `actionlint` limpo e actions fixadas por SHA |

## 4. Gates gerais

Rode e guarde o resultado de cada um:

```
pnpm lint
pnpm typecheck
pnpm arch
pnpm test
pnpm build
```

(Script que não existe no package.json conta como "não se aplica", não como falha.)

## 5. Auto-revisão

- Leia o diff inteiro com a skill `clean-code`. BLOQUEANTE encontrado: corrija antes de abrir, ou abra como rascunho listando-o.
- Arquivo sensível no diff (migração, schema, auth, `.github/`, `Dockerfile`, `.env*`, dependência nova): destaque na descrição em "Atenção".
- Achado de segurança vai **só para o dono na conversa**, nunca na descrição do PR.

## 6. Abrir

```
gh pr create [--draft] --title "<título>" --body-file <arquivo>
```

Descrição:

```markdown
## O que muda
<2–4 linhas: o problema e o que foi feito>

## Por quê
<motivo; em fix, a causa raiz>

## Atenção
<arquivos sensíveis, decisões, riscos — ou "nada">

## Verificação
| Gate | Resultado |
|---|---|
| lint | ✅ / ❌ / não se aplica |
| typecheck | |
| arch | |
| test | |
| build | |
| gate do tipo | |
```

Responda com o link do PR e, se for rascunho, o que falta.

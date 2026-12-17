---
name: clean-code
description: Regras de código dos apps pessoais (TypeScript, React/Next, NestJS). Use ao escrever, revisar ou refatorar código, ou quando pedirem "clean code", "revisa esse código", "está limpo?".
---

# Clean code

Duas severidades:

- **BLOQUEANTE**: precisa corrigir antes do merge. Vale para tipos em código de produção, segurança, dinheiro e datas, e qualquer regra cuja quebra já causa bug.
- **SUGESTÃO**: o resto. Aponte, mas não trave.

Na revisão, liste cada achado como `arquivo:linha — regra — por quê — como fica`. Sem achado, diga só "sem achados".

## Tipos (BLOQUEANTE)

- Sem `any`, sem `as X` forçado, sem `!` de não-nulo, sem `@ts-ignore`/`@ts-expect-error` sem motivo escrito. Permitidos: `as const`, `satisfies`.
- Dado de fora (request, env, banco, API) é validado na borda (zod) e o tipo sai do schema, não é escrito duas vezes.
- `switch` sobre união fecha com caso exaustivo (`never`).

## Segurança (BLOQUEANTE)

- SQL sempre parametrizado; nada de montar string com entrada do usuário.
- Autorização confere no servidor, nunca só escondendo botão.
- Token e sessão em cookie httpOnly; nunca em `localStorage`.
- Nada de `dangerouslySetInnerHTML` com dado do usuário.
- Segredo só em variável de ambiente; nunca em log, erro ou resposta.

## Dinheiro e datas (BLOQUEANTE)

- Dinheiro em centavos inteiros. Nunca float.
- Data e hora gravadas em UTC; "só data" como `YYYY-MM-DD`. Fuso só na exibição.

## Fluxo

- Retorno antecipado em vez de `if` aninhado; no máximo 3 níveis.
- Sem ternário aninhado.
- Funções com até ~40 linhas, componentes com até ~150. Mais que 3 parâmetros vira objeto.
- Não mute argumentos.

## Nomes e constantes

- Identificadores em inglês; texto de interface em português.
- Número ou string com significado vira constante `UPPER_SNAKE`. Se a constante já existe, use-a.
- Export que ninguém usa é apagado.

## Simplicidade

- Abstraia na 3ª repetição (na 2ª se for regra de negócio).
- Sem interface com uma implementação só, sem fábrica para um produto, sem config para valor que não muda.
- Biblioteca nova só com motivo escrito; antes, veja se a plataforma ou algo já instalado resolve.

## Erros e assíncrono

- Sem `catch` vazio: trate, relance com contexto ou deixe subir.
- Sem promise solta: `await`, `void` explícito ou retorno.
- Chamadas independentes em `Promise.all`.
- Sem `console.*` em produção: logger estruturado.

## Comentários

- Código diz o quê; comentário só para o porquê que não dá para ler no código, ou diretiva de ferramenta.

## Testes

- Um comportamento por teste, com nome que diz o comportamento.
- Valor esperado literal, não recalculado no teste.
- Mock só do que sai do processo (rede, banco, relógio).

## React / Next.js

- Server Component por padrão; `"use client"` só onde há interação.
- Render puro. Estado que dá para derivar não vira estado.
- `useEffect` não sincroniza estado com estado: calcule no render.
- Regra fora do componente: hook ou função pura.

## NestJS

- Controller fino: recebe DTO validado, chama o service, devolve.
- Regra no service; exceções do Nest (`NotFoundException`…), não `throw new Error`.
- Sem N+1: carregue em lote. Escrita em mais de uma tabela vai em transação.
- Config via `ConfigService`, nunca `process.env` espalhado.

# .github — gates e agentes dos apps pessoais

Workflows reaproveitáveis, modelos e skills para todos os apps de `natanbalthazar`.
Tudo grátis: nenhum gate usa IA paga.

## Gates

| Gate | Workflow | Trava o merge? | O que faz |
|---|---|---|---|
| CI | `ci-node.yml` | sim | instala com lockfile congelado, `pnpm audit` (alto+), lint, tipos, arquitetura, testes e build |
| Arquitetura | dentro do CI (`pnpm arch`) | sim | dependency-cruiser: sem ciclos, tela não acessa banco, módulo só entra pelo `index.ts` |
| Workflows | `workflow-lint.yml` | sim | actionlint + toda action externa fixada por SHA |
| React Doctor | `react-doctor.yml` | não (só comenta) | problemas de React só no que o PR mudou |
| Dependências | `dependabot.yml` | — | atualiza npm e actions toda semana, esperando 7 dias após cada release |

Cada etapa do CI só roda se o script existir no `package.json` (`pnpm run --if-present`).

## Usar num app novo

1. Copie de `templates/`:
   - `ci.yml` → `.github/workflows/ci.yml` (troque `<SHA>` pelo commit atual deste repo)
   - `dependabot.yml` → `.github/dependabot.yml`
   - `dependency-cruiser.cjs` → `.dependency-cruiser.cjs`
   - `pnpm-workspace.yaml`, `.nvmrc`, `AGENTS.md`, `CLAUDE.md` → raiz
2. No `package.json`, crie os scripts `lint`, `typecheck` (`tsc --noEmit`), `arch` (`depcruise src --config .dependency-cruiser.cjs`), `test` e `build`.
3. No GitHub do app: Settings → Branches → regra para `main` exigindo os checks `ci / ci` e `workflows / lint` (job do app / job do workflow reaproveitado).

Para pegar o SHA atual: `gh api repos/natanbalthazar/.github/commits/main --jq .sha`

## Skills (Claude Code)

- `skills/clean-code`: regras de código, com severidade BLOQUEANTE/SUGESTÃO.
- `skills/pr-architect`: prepara o PR (tipo, gates, auto-revisão, descrição).

Para ficarem disponíveis em todos os projetos:

```sh
ln -s "$PWD/skills/clean-code" ~/.claude/skills/clean-code
ln -s "$PWD/skills/pr-architect" ~/.claude/skills/pr-architect
```

## Segurança da cadeia de dependências

- Actions fixadas por SHA (o caso tj-actions trocou tags existentes por código malicioso).
- pnpm com `strictDepBuilds`: pacote novo com script de instalação faz a instalação falhar até ser aprovado.
- `minimumReleaseAge` de 3 dias e cooldown de 7 dias no Dependabot.
- `persist-credentials: false` no checkout e `permissions` mínimas em cada workflow.

## De fora, de propósito

- Review com IA: decisão de não ter custo. Dá para adicionar depois como mais um workflow.
- Gate de aprovação humana: com um dev só, não há segunda pessoa para aprovar.
- Agente de QA e deploy: dependem da infraestrutura de cada app.
- API gateway: cada app confere o token do auth sozinho; reavaliar se surgirem muitos serviços de backend ou API pública com cotas.

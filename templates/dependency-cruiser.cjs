// Gate de arquitetura. Copie para a raiz do app como .dependency-cruiser.cjs
// e adicione no package.json:  "arch": "depcruise src --config .dependency-cruiser.cjs"
// devDependencies: dependency-cruiser@18 e typescript@6 (a 7.0 ainda não é suportada; a 7.1+ será).
//
// Convenção esperada (ajuste os caminhos se o app for diferente):
//   src/app, src/components  → telas (Next.js)
//   src/server               → acesso a dados e regras no servidor (src/server/db = banco)
//   src/modules/<nome>       → módulos de domínio; outros módulos só entram pelo index.ts
/** @type {import('dependency-cruiser').IConfiguration} */
module.exports = {
  forbidden: [
    {
      name: 'sem-ciclos',
      comment: 'Import circular: um arquivo depende de si mesmo por outro caminho.',
      severity: 'error',
      from: {},
      to: { circular: true },
    },
    {
      name: 'import-quebrado',
      comment: 'Import que não resolve para nenhum arquivo ou pacote.',
      severity: 'error',
      from: {},
      to: { couldNotResolve: true },
    },
    {
      name: 'producao-sem-devdeps',
      comment: 'Código de produção usando pacote de devDependencies (quebra no deploy).',
      severity: 'error',
      from: { path: '^src', pathNot: '\\.(test|spec)\\.[jt]sx?$' },
      to: { dependencyTypes: ['npm-dev'], dependencyTypesNot: ['type-only'] },
    },
    {
      name: 'producao-sem-testes',
      comment: 'Código de produção importando arquivo de teste.',
      severity: 'error',
      from: { pathNot: '\\.(test|spec)\\.[jt]sx?$' },
      to: { path: '\\.(test|spec)\\.[jt]sx?$' },
    },
    {
      name: 'tela-sem-banco',
      comment: 'Telas e componentes não falam com o banco: passam por src/server.',
      severity: 'error',
      from: { path: '^src/(app|components)/' },
      to: { path: '^src/server/db/' },
    },
    {
      name: 'modulo-pela-porta',
      comment: 'Um módulo só usa outro pelo index.ts dele, nunca pelos arquivos internos.',
      severity: 'error',
      from: { path: '^src/modules/([^/]+)/' },
      to: { path: '^src/modules/[^/]+/.+', pathNot: ['^src/modules/$1/', '^src/modules/[^/]+/index\\.ts$'] },
    },
    {
      name: 'arquivo-orfao',
      comment: 'Arquivo que ninguém importa: provavelmente código morto.',
      severity: 'warn',
      from: {
        orphan: true,
        pathNot: ['\\.d\\.ts$', '(^|/)\\.[^/]+$', '\\.config\\.[cm]?[jt]s$', '\\.(test|spec)\\.[jt]sx?$', '^src/app/'],
      },
      to: {},
    },
  ],
  options: {
    doNotFollow: { path: 'node_modules' },
    tsPreCompilationDeps: true,
    tsConfig: { fileName: 'tsconfig.json' },
    enhancedResolveOptions: {
      exportsFields: ['exports'],
      conditionNames: ['import', 'require', 'node', 'default', 'types'],
    },
  },
};

# TASK-006.1 — Reorganizar o código

Estado — concluída

## Objetivo e escopo

Organizar o código sem mudar comportamento, visual, URLs ou textos. Princípios aprovados: KISS, arquitetura mais limpa e um pouco de SOLID (uma responsabilidade por arquivo, composição simples, sem interfaces, classes ou camadas desnecessárias).

Estrutura sugerida (organização por tipo, CSS por componente, alias `@/`):

```
app/[locale]/page.tsx   → fino: Suspense + leitura da seleção
components/
  portfolio/ header/ explorer/ timeline/ scene/ context-panel/ social-links/
  (cada pasta: componente .tsx + .module.css próprio)
lib/sections/
  data.ts        → sections e tipos
  selection.ts   → resolveSelection
  paths.ts       → sectionUrl, contentKey e chaves de mensagem
hooks/           → somente se reduzir repetição (ex.: drawer, fechar no desktop)
```

- Separar os componentes hoje em `app/[locale]/page.tsx` (SocialLinks, Explorer, Timeline, Portfolio, Home) em arquivos próprios, dividindo também o Portfolio em Header, LanguageSwitch, ThemeToggle, cena, painel de detalhes etc.
- Dividir `sections.ts` por responsabilidade.
- Dividir `page.module.css` em um CSS module por componente.
- Eliminar repetições: chaves de mensagem de nome de seção e etapa, mapa de ícones, links sociais, props do botão de recolher o painel e URL do idioma montada à mão no Timeline (usar o mecanismo do `next-intl`, mantendo o comportamento de `pushState`/histórico).
- Habilitar o alias `@/` no `tsconfig` e usá-lo nos imports.
- Meta (não regra): manter arquivos abaixo de ~150 linhas.

## Fora do escopo

Mudar visual, comportamento, URLs, idiomas ou textos; a página `/design-system`; novos recursos; GSAP e SVG.

## Critérios de aceitação e como testar

- Comportamento e visual idênticos: mesmas URLs, idiomas, temas, menu móvel, timeline e painel.
- Um componente por arquivo, cada módulo com uma responsabilidade clara.
- Sem lógica duplicada para chaves de mensagem, URLs e links sociais.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Teste visual do usuário no navegador, com o roteiro da TASK-006.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, com organização por tipo, CSS por componente e alias `@/`. Meta de ~150 linhas por arquivo, sem limite rígido. Executor: o mesmo subagente `executor` da TASK-006.

## Alterações e resultados dos testes

Estrutura criada: `lib/sections/` (`data.ts`, `selection.ts`, `paths.ts`) e `components/` com `portfolio`, `header` (Header, LanguageSwitch, ThemeToggle), `drawer`, `explorer` (Explorer, ExplorerEntry, icons), `timeline`, `scene`, `context-panel` (ContextPanel, PanelToggle), `social-links` e `ui` (estilos compartilhados). Cada componente tem seu `.module.css`. `app/[locale]/page.tsx` ficou com 12 linhas. O alias `@/*` foi habilitado no `tsconfig.json`. O Timeline usa `getPathname` do `next-intl`. O maior arquivo de código tem 87 linhas.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`, mais o teste com `next start` e `curl` (redirecionamento, `lang`, parâmetros inválidos e `/design-system`). O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram) e conferiu a estrutura e o `Portfolio.tsx`. Ponto para o teste visual: hover, foco e altura mínima do menu agora vêm de classes compartilhadas e de CSS modules separados. Mudança sutil informada: o `pushState` do Timeline na etapa Início gera `/pt-BR` em vez de `/pt-BR/`. Teste visual do usuário: ambiente testado, sem problemas. Sem correções pendentes.

# TASK-007.1 — Alinhar as peças SVG à grade

Estado — concluída

## Objetivo e escopo

Corrigir o desalinhamento entre as peças isométricas da TASK-007 e a grade de fundo, apontado pelo usuário na revisão visual.

Causa provável (diagnóstico do Planner, a partir do código): a grade de fundo (`.sample-grid`, CSS) usa linhas a ±30° com células fixas de 24 px ancoradas no painel, enquanto as peças usam projeção 2:1 (~26,6°) em um SVG que se redimensiona. Ângulo, escala e posição divergem. A `Platform` ainda desenha a própria grade sobre o fundo.

Correção aprovada pelo usuário:
- Passar a projeção para 30° real: em `lib/isometric/project.ts`, a altura da célula passa a ser `TILE_WIDTH / √3`. Ajustar as peças e as `viewBox`es da demonstração para continuarem enquadradas.
- Criar o componente `IsoGrid` em `components/svg/`, que desenha a grade dentro do SVG com a mesma projeção das peças, de modo que grade e peças compartilhem coordenadas.
- Na demonstração (`components/design-system/`), substituir o fundo CSS (`sample-grid`) pela `IsoGrid` nos painéis isométricos. Manter a `Platform` como piso elevado sobre a grade, sem competir visualmente com ela (rever a grade interna da `Platform` se necessário).
- Cada peça deve ocupar células inteiras ou meias células.
- Meta (não regra) de ~150 linhas por arquivo.

## Fora do escopo

Mudar o formato das peças, os temas ou o restante do `/design-system`; alterar `.sample-grid` em `app/globals.css` (continua nas outras páginas e na cena atual do site); integração ao site principal, GSAP e a cena inicial (TASK-009).

## Critérios de aceitação e como testar

- As linhas da grade ficam a 30° e são paralelas às arestas das peças.
- As peças se encaixam nas células nos dois temas e em três tamanhos de tela, inclusive ao redimensionar.
- Sem grades duplicadas competindo na demonstração.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual do usuário.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28: projeção em 30° real e `IsoGrid` dentro do SVG, como correção da TASK-007. Executor: o mesmo subagente `executor`.

## Alterações e resultados dos testes

`TILE_HEIGHT` passou a `TILE_WIDTH / Math.sqrt(3)` (eixos a 30°) e `BLOCK_HEIGHT` a `TILE_HEIGHT`, para o cubo ter as três arestas iguais. Criado `components/svg/IsoGrid.tsx`, que desenha a grade dentro do SVG com a mesma projeção das peças. A `Platform` virou só a laje fina, sem grade interna. Na demonstração, a cena usa `<IsoGrid from={-1} to={5} />`, o `viewBox` passou para `-192 -100 384 300`, o painel perdeu o fundo `sample-grid` e o contêiner da cena foi para `max-w-xl`. Peças em células inteiras ou meias células. `.sample-grid`, o formato das peças e os temas não mudaram.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200. O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram) e confirmou que `app/globals.css` não foi alterado. A grade vai de -1 a 5 e é cortada pelo `viewBox` nas bordas, intencionalmente; pode estender ou desvanecer se o usuário preferir. Pendente: revisão visual do usuário.

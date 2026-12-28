# TASK-007.4 — Uniformizar as alturas das peças SVG

Estado — concluída

## Objetivo e escopo

Deixar as peças dentro da grade com tamanhos parecidos, como o usuário definiu (variação leve de altura, até cerca de 1,4, com o cubo de 1,0 como referência). Todas mantêm a base de 1 célula.

Alturas hoje e alvo:
- Cubo de destaque: 1,0, sem mudança. Continua um cubo de verdade.
- Terminal: 1,4 (base 0,2 + monitor 1,2), sem mudança.
- Servidor: 1,8 (3 módulos de 0,6) → cerca de 1,35 (3 módulos de 0,45). Manter os 3 módulos preserva a aparência de rack, e as luzes são reduzidas na mesma proporção.

Escopo:
- Reduzir a altura do `Server` (módulos e luzes) em `components/svg/Server.tsx`, derivando valores de constantes nomeadas. Se o ajuste exigir mudar o terminal ou o bloco, consultar o Planner antes.
- Ajustar os `viewBox` da cena e das peças soltas na demonstração se o enquadramento mudar.
- Revisar a ordem de desenho e as conexões da cena para nada ficar escondido com a nova altura.
- Meta (não regra) de ~150 linhas por arquivo.

## Fora do escopo

Formato do cubo e do terminal, temas, posições das peças na grade, arrastar a cena (TASK-007.5), GSAP e integração ao site. Não alterar `app/globals.css`.

## Critérios de aceitação e como testar

- As três peças ficam com altura entre 1,0 e 1,4 e base de 1 célula.
- A cena e as peças soltas continuam enquadradas nos dois temas.
- Linhas e peças continuam sem oclusão indevida.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual do usuário.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28. Executor: o mesmo subagente `executor`.

## Alterações e resultados dos testes

Em `components/svg/Server.tsx`, constantes nomeadas `UNITS = 3`, `UNIT_HEIGHT = 0.45`, `LIGHT_BOTTOM = UNIT_HEIGHT * 0.5` e `LIGHT_TOP = UNIT_HEIGHT * 2/3`; módulos e luzes derivam delas. O `viewBox` do servidor solto em `components/design-system/IsometricDemo.tsx` passou de `-40 -75 80 120` para `-40 -60 80 105`. Cena, cubo, terminal, temas e posições não mudaram. Alturas finais: cubo 1,0, terminal 1,4 (base 0,2 + monitor 1,2) e servidor 1,35 (3 módulos de 0,45).

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200. O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram), conferiu as constantes em `Server.tsx` e que `app/globals.css` não foi alterado. Se o servidor parecer baixo demais, basta ajustar `UNIT_HEIGHT`. Revisão visual do usuário: ficou ótimo. Sem correções pendentes.

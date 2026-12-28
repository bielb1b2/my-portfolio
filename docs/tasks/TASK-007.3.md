# TASK-007.3 — Corrigir a composição da cena de demonstração

Estado — concluída

## Objetivo e escopo

Na revisão visual da TASK-007.2, a cena passou a ocupar o painel e a grade apareceu, mas o usuário apontou erros no cubo de destaque e na linha de conexão. Análise do Planner a partir de `components/design-system/IsometricScene.tsx` e das peças:

1. A `Platform` (laje em z = 0,25) cobre a `IsoGrid` (z = 0), então não há linhas de célula sob as peças.
2. As peças estão em meias células: servidor em (0,5; 0,5), cubo em (2,5; 0) e terminal em (2,5; 2,5). Elas atravessam as linhas da grade, e o cubo encosta no limite de trás da plataforma.
3. A conexão (1,5; 1) → (3; 1) → (3; 2,5) tem a quina na base da frente do cubo e o fim na borda de trás do terminal. Como ambos são desenhados depois, cobrem a linha, que parece sumir atrás do cubo e reaparecer.
4. No terminal, o monitor fica na frente da base e sobra uma ponta de base atrás dele.

Correções aprovadas:
- Mostrar a grade também sobre a plataforma, no nível do topo dela, para as células ficarem visíveis sob as peças (sem grades duplicadas conflitantes fora da plataforma).
- Colocar cada peça em uma célula inteira (posições inteiras), com as arestas sobre as linhas da grade.
- Redesenhar a conexão passando pelo centro de células livres, com início e fim claramente nas bordas das peças, sem trechos escondidos atrás de outras peças. O cubo e o terminal devem ficar visivelmente ligados ao servidor.
- Conferir a ordem de desenho (menor x + y primeiro) para que nada cubra a linha indevidamente.
- Corrigir a base do terminal para o monitor ficar centrado sobre a base, sem a ponta sobrando atrás.
- Meta (não regra) de ~150 linhas por arquivo.

## Fora do escopo

Mudar o formato das demais peças, os temas, zoom e arrastar (TASK-007.4), GSAP, Three.js e a integração ao site. Não alterar `app/globals.css`.

## Critérios de aceitação e como testar

- Todas as peças ocupam células inteiras, com arestas sobre as linhas da grade.
- A grade é visível sob as peças, na plataforma e fora dela.
- A linha liga as peças de ponta a ponta, sem trechos escondidos.
- O terminal fica centrado sobre a base.
- Vale para os dois temas e ao redimensionar a janela.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual do usuário.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, incluindo a correção da base do terminal. Executor: o mesmo subagente `executor`.

## Alterações e resultados dos testes

Alterados `components/design-system/IsometricScene.tsx` e `components/svg/Terminal.tsx`. Uma segunda `IsoGrid` (`from={0} to={4} z={0.25}`) é desenhada depois da plataforma, no nível do topo dela. Peças em células inteiras (plataforma 0..4, topo em z = 0,25): servidor em (1, 1), cubo de destaque em (3, 1) e terminal em (1, 3). Duas conexões retas pelo centro de células livres: servidor→cubo, de (2; 1,5) a (3; 1,5), e servidor→terminal, de (1,5; 2) a (1,5; 3). No terminal, o monitor tem profundidade 0,3 e fica centrado sobre a base (y de 0,35 a 0,65), sem a ponta sobrando atrás. Ordem de desenho: menor x + y primeiro.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200. O Executor não abriu navegador; a ausência de oclusão foi verificada por raciocínio sobre as coordenadas.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram), conferiu as coordenadas em `IsometricScene.tsx` e confirmou que `app/globals.css` não foi alterado. Ponto de atenção informado pelo Executor: na ponta do terminal, a base cobre cerca de 7 px finais da linha; se parecer estranho, terminar a linha 0,05 antes. Revisão visual do usuário: o desenho ficou bom nos dois temas. Sem correções pendentes.

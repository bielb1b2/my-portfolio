# TASK-007 — Base dos componentes SVG isométricos

Estado — concluída (com ajustes nas TASK-007.1, 007.2 e 007.3)

## Objetivo e escopo

Criar a infraestrutura de SVG isométrico e um conjunto mínimo de peças reutilizáveis, para a cena inicial (TASK-009) e as animações (TASK-008). A perspectiva isométrica fixa já está aprovada, sem controles de câmera.

- Helper de projeção isométrica em `lib/isometric/`, que converte coordenadas (x, y, z) em pontos 2D, evitando números mágicos nas peças.
- Peças base em `components/svg/`: bloco (cubo), plataforma sobre a grade e conexão (linha) entre peças.
- Peças temáticas feitas a partir das bases: servidor e terminal.
- Estilo aprovado: contorno marcado com preenchimento chapado, como o visual retrô mecânico dos botões.
- Cores vindas das variáveis dos temas Retro Blue e Midnight Blue, sem código específico por tema.
- Demonstração em uma nova seção na parte de baixo da página `/design-system`, para revisão nos dois temas.
- Seguir a organização já aprovada: uma responsabilidade por arquivo e meta de ~150 linhas por arquivo (sem limite rígido).

## Fora do escopo

Montar a cena inicial, GSAP e animações, integrar as peças ao site principal, controles de câmera e ilustrações finais dos projetos.

## Critérios de aceitação e como testar

- As peças usam a mesma projeção isométrica fixa e se encaixam na grade.
- Ficam legíveis nos dois temas e com tamanho ajustável, sem pixelização.
- Têm `aria-hidden` (decorativas) ou `title` (informativas).
- A demonstração aparece no fim de `/design-system` e o restante da página não muda.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual do usuário nos dois temas.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, com as peças bloco, plataforma, conexão, servidor e terminal, demonstração no `/design-system` mais abaixo e estilo de contorno marcado com preenchimento chapado. Executor: o mesmo subagente `executor` das tarefas anteriores.

## Alterações e resultados dos testes

Criados `lib/isometric/` (`project.ts` com `project` e `toPoints`; `box.ts` com `boxFaces`), `components/svg/` (`IsoCanvas`, `Block`, `Platform`, `Connection`, `Server`, `Terminal` e `iso.module.css`) e `components/design-system/` (`IsometricDemo`, `IsometricScene`). Em `app/design-system/page.tsx` só foram acrescentados o import e `<IsometricDemo />` no fim. Projeção fixa 2:1 com constantes nomeadas, contorno de 2 px com `vector-effect: non-scaling-stroke` e cores pelas variáveis dos temas. A demonstração mostra dois painéis (Retro e Midnight), cada um com uma cena completa e peças em três tamanhos.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200 com 27 `<svg>`. O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram), confirmou que `app/design-system/page.tsx` só ganhou 2 linhas e que todos os arquivos têm menos de 60 linhas. Proporções do servidor, luzes, prompt do terminal e cor das faces de destaque foram ajustadas só no código e podem pedir ajuste fino. A ordem de desenho é manual (menor x+y primeiro); a TASK-009 pode precisar de um helper de ordenação. Pendente: revisão visual do usuário.

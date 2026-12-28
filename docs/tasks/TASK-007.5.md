# TASK-007.5 — Arrastar a cena SVG (sem zoom)

Estado — concluída

## Objetivo e escopo

Permitir ao visitante arrastar a cena isométrica para explorá-la, sem zoom e sem rotação. A perspectiva continua fixa (ver decisão "Cena com arrastar, sem zoom e com peças de tamanho parecido" em `docs/decisions.md`). O componente fica reutilizável para a cena inicial (TASK-009).

- Componente `Pannable` em `components/svg/`, que envolve o `IsoCanvas` e desloca a área visível alterando o `viewBox`. As peças e a grade não mudam.
- Arrastar com mouse, toque e caneta (pointer events), com cursor de mão e captura do ponteiro, para o arrastar não se perder ao sair da cena.
- Limites de deslocamento: a cena pode sair no máximo cerca de metade do quadro, para sempre sobrar algo visível.
- Teclado: com o foco no componente, as setas movem a cena. Foco visível. O `/design-system` não tem o provider do `next-intl`, então o `Pannable` recebe os textos (rótulo acessível, dica e botão Centralizar) por props, sem texto fixo no componente. A demonstração passa textos em português (página só em pt-BR). As chaves em `messages/` serão criadas na TASK-009, quando o componente entrar no site.
- Botão "Centralizar" que devolve a cena à posição inicial, visível apenas depois que a cena for movida.
- Dica curta "Arraste para explorar" (texto por prop), que some depois da primeira interação.
- No toque, `touch-action` configurado para arrastar a cena sem rolar a página junto.
- Movimento reduzido: sem animação de retorno.
- Lógica pura (limites, conversão de pixels para unidades do `viewBox`) em arquivo separado e pequeno, fácil de testar.
- Demonstração na seção isométrica do `/design-system`, nas cenas dos dois temas.
- Meta (não regra) de ~150 linhas por arquivo, seguindo a organização atual e o alias `@/`.

## Fora do escopo

Zoom, rotação, inércia, integração ao site principal (TASK-009), GSAP, animações das peças e alterações nas peças ou temas. Não alterar `app/globals.css`.

## Critérios de aceitação e como testar

- Arrastar com mouse e toque funciona e respeita os limites.
- Setas movem a cena e o botão Centralizar a devolve à posição inicial; o botão só aparece depois de mover.
- Grade e peças continuam alinhadas em qualquer posição e o contorno mantém a espessura.
- A página não rola ao arrastar a cena no celular.
- O componente não tem texto fixo: rótulo, dica e botão vêm por props.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual e de uso feita pelo usuário no navegador.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, com limite de cerca de metade do quadro, botão Centralizar só depois de mover e dica textual que some após a primeira interação. Executor: o mesmo subagente `executor`.

## Alterações e resultados dos testes

Criados `lib/isometric/pan.ts` (lógica pura: `clampOffset`, `pixelsToUnits`, `keyStep`, `isMoved`, `viewBoxFor`), `components/svg/Pannable.tsx` e `components/svg/pannable.module.css`. Alterados `components/design-system/IsometricScene.tsx` (agora só as peças, exporta `SCENE_BOX`) e `IsometricDemo.tsx` (envolve a cena em `<Pannable>` com textos em português). O `Pannable` só altera o `viewBox`, usa pointer events com `setPointerCapture`, `touch-action: none`, setas no teclado com foco visível, botão Centralizar fora da área arrastável (aparece só depois de mover) e dica que some na primeira interação. Rótulo, dica e botão vêm por props. Há um `biome-ignore` justificado para `noNoninteractiveTabindex` na área arrastável.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200, com a dica no HTML. A lógica pura foi verificada com um script temporário em Node, fora do projeto (limites, conversão de pixels, passo das setas, `isMoved` e `viewBoxFor`). O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram), leu `pan.ts` (37 linhas) e `Pannable.tsx` (109 linhas) e confirmou que `app/globals.css` não foi alterado. Pontos para o teste de uso: `touch-action: none` na cena impede rolar a página com o dedo sobre ela no celular; `role="application"` faz leitores de tela passarem a tratar as teclas como da cena. Teste do usuário: aprovado, sem correções pendentes.

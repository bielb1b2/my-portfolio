# TASK-007.2 — Corrigir o tamanho da cena SVG e a visibilidade da grade

Estado — concluída

## Objetivo e escopo

Na revisão visual da TASK-007.1, o usuário viu a cena principal de cada painel minúscula (um losango de ~25 px), com as peças soltas normais, e não conseguiu ver a grade. Hipótese do Planner: o `IsoCanvas` usa `width="100%"` e `height="100%"` e o contêiner da cena não tem altura definida, então o SVG colapsa. As peças soltas funcionam porque estão em caixas de tamanho fixo (`size-16` etc.). A grade da `IsoGrid` fica dentro da cena minúscula e tem pouco contraste. Por trás dos painéis, a `.sample-grid` da página continua visível e independente das peças.

- Investigar a causa real e corrigir o colapso, para a cena preencher a largura do painel e se redimensionar sem colapsar (por exemplo, deixando o SVG com altura proporcional ao `viewBox`, sem `height="100%"` quando o pai não tem altura).
- Aumentar o contraste da `IsoGrid` para ficar legível nos dois temas, sem competir com as peças.
- Verificar se a grade da página (`.sample-grid`) aparece atrás dos painéis; se aparecer, tornar o painel opaco.
- Meta (não regra) de ~150 linhas por arquivo.

## Fora do escopo

Zoom e arrastar (TASK-007.3), GSAP, Three.js, mudar o formato das peças ou os temas, alterar `.sample-grid` em `app/globals.css` e a integração ao site principal.

## Critérios de aceitação e como testar

- A cena ocupa a largura do painel e se redimensiona sem colapsar, nos dois temas.
- A grade é visível e continua alinhada às peças.
- Nada atrás do painel interfere na leitura da cena.
- As peças de tamanho fixo (cubos e servidor) continuam como estão.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Revisão visual do usuário.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, junto com a decisão de continuar com SVG. Executor: o mesmo subagente `executor`.

Correção aprovada pelo usuário em 2026-12-28: na revisão visual a cena continuou minúscula. A causa real, confirmada no CSS compilado (`.max-w-xl{max-width:24px}`), é que `max-w-md`/`max-w-xl` usam os tokens `--spacing-*` do tema. Trocar `max-w-xl` por um valor explícito (ex.: `max-w-[36rem]`) em `components/design-system/IsometricDemo.tsx` e conferir o CSS compilado.

## Alterações e resultados dos testes

Causa (por raciocínio sobre o código, sem medir no navegador): `width="100%" height="100%"` no `IsoCanvas` com um contêiner sem altura definida. O `IsoCanvas` passou a usar `display: block; width: 100%; height: auto`, de modo que a altura segue a proporção do `viewBox`. Nova prop opcional `fill` (`height: 100%`) para as peças de tamanho fixo (cubos e servidor). O traço da `IsoGrid` passou de `var(--rule)` a `color-mix(in srgb, var(--ink) 40%, transparent)` com espessura 1,5. O painel já era opaco. Alterados `components/svg/IsoCanvas.tsx`, `components/svg/iso.module.css` e `components/design-system/IsometricDemo.tsx`.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. `curl` em `/design-system` respondeu 200. O Executor não abriu navegador.

## Revisão, correções e pendências

Na revisão visual a cena continuou com 24 px. Causa real: `max-w-xl` usa o token `--spacing-xl`. O Executor trocou por `max-w-[36rem]` em `components/design-system/IsometricDemo.tsx`; o CSS compilado contém `max-w-\[36rem\]{max-width:36rem}` e nenhum outro código colide com os tokens (a classe `.max-w-xl` ainda é gerada porque os `.md` a citam, o que é inofensivo). Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`. O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram) e confirmou que `app/globals.css` não foi alterado. Se a grade ainda estiver fraca, ajustar a mistura (40%) ou a espessura (1,5). Revisão visual do usuário: a cena agora ocupa o painel e a grade aparece. Restam erros de composição (cubo de destaque e linha de conexão), tratados na TASK-007.3.

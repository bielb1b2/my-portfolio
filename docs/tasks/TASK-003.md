# TASK-003 — Fundamentos visuais do portfólio

Estado — concluída

## Objetivo e escopo

Traduzir a [referência](../references/2.png) em estilos reutilizáveis no Tailwind. Definir cores por função, tipografia, espaçamento, bordas, raios e sombras. Demonstrar botão, item de navegação e etiqueta em uma amostra isolada para revisão.

### Paletas aprovadas

| Tema | Fundo | Superfície | Texto | Azul principal | Seleção | Bordas |
| --- | --- | --- | --- | --- | --- | --- |
| Claro · Retro Blue | #F7F3EB | #FFFCF5 | #252D3D | #315DA8 | #C6DAFA | #B9B6AD |
| Escuro · Midnight Blue | #101827 | #182338 | #E2E8F0 | #60A5FA | #243F68 | #344968 |

Mostrar a mesma amostra nos dois temas. Usar texto padrão sobre seleção e a cor de fundo sobre o botão azul. Reservar bordas suaves para decoração e usar o azul principal para indicar foco.

### Tipografia aprovada

Usar Space Mono em toda a interface, nos dois temas e idiomas. Proposta de pesos — 400 para navegação, etiquetas, descrições e parágrafos, 700 para logo, títulos e botões.

### Bordas e sombras aprovadas

Usar o estilo retrô mecânico nos dois temas. Aplicar bordas de 1,5 px, raio de 6 px e sombras sólidas de 3 px sem desfoque. Ao pressionar um botão, deslocá-lo na direção da sombra e reduzir a sombra para simular o afundamento.

### Espaçamentos aprovados

Usar a escala de 4 px nos dois temas. No desktop, manter a navegação compacta. No celular, ampliar o espaço entre controles e a área de toque.

| Token | xs | sm | md | lg | xl | 2xl | 3xl |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Espaço em px | 4 | 8 | 12 | 16 | 24 | 32 | 48 |

### Iconografia aprovada

Usar Phosphor Duotone na navegação lateral e Phosphor nos botões e controles de idioma e tema. Demonstrar os ícones na amostra dos dois temas. Reservar os SVGs personalizados das cenas e dos objetos isométricos para a TASK-007.

### Estados de interação aprovados

Usar transições CSS e respeitar prefers-reduced-motion, preservando os sinais visuais sem deslocamento ou animação quando a redução estiver ativa.

| Estado | Comportamento |
| --- | --- |
| Repouso | Borda definida e sombra sólida de 3 px |
| Hover | Elevação de 1 px e destaque azul em 150 ms |
| Pressionado | Deslocamento de 3 px e remoção da sombra em 80 ms |
| Foco por teclado | Contorno azul externo de 2 px com espaço até a borda |
| Selecionado | Fundo azul suave, texto destacado e indicador lateral em 200 ms |
| Desabilitado | Cores atenuadas, sem sombra e sem ação |
| Carregando | Indicador de progresso e bloqueio de ações repetidas |

Definir 300 ms para a transição de tema. Mostrar ambos os temas na amostra sem implementar o seletor global.

## Fora do escopo

Layout definitivo, navegação entre seções, cenas SVG, animações com GSAP e seletor global de tema.

## Critérios de aceitação e como testar

- Conferir contraste mínimo de 4,5:1 para texto normal nas combinações utilizadas.
- Testar os sete estados aplicáveis em ambos os temas, incluindo navegação por teclado, bloqueio de cliques repetidos e redução de movimento.
- Inspecionar a amostra em telas estreitas e largas com textos em português e inglês.
- Rodar pnpm check, pnpm typecheck e pnpm build.

## Aprovações por delegação

Direção visual e estados de interação aprovados. Primeira delegação aprovada pelo usuário para o Executor persistente `/root/biome`.

## Alterações e resultados dos testes
O Executor implementou /design-system, ajustou os estilos globais, o layout raiz, a configuração do Biome e as dependências. Passaram instalação congelada, pnpm peers check, check, typecheck e build.

## Revisão, correções e pendências

O Planner repetiu check e typecheck. No Chromium, conferiu 1440, 390 e 320 px, Space Mono, foco e largura sem rolagem horizontal. Em 1440 e 320 px, validou troca de idioma, inversão dos temas, navegação independente, bloqueio durante carregamento e transição de hover (150 ms ou 0 ms com redução de movimento). O usuário aprovou a demonstração visual sem solicitar ajustes.

# TASK-004 — Layout principal

Estado — concluída

## Objetivo e escopo
Apresentar Gabriel.dev como Engenheiro de Software — Backend.

### Decisões aprovadas

- Logo de terminal em Space Mono Bold com o texto exato `gabriel.dev_`, sem prefixo.
- Cabeçalho com logo à esquerda. À direita, idioma, tema, [GitHub](https://github.com/bielb1b2) e [LinkedIn](https://www.linkedin.com/in/gabrielvt-souza/), nessa ordem.
- Menu lateral em estilo explorador de arquivos, com Projetos expansível e indicação da seção ativa.

- O cursor `_` do logo será azul e piscará suavemente. Mantê-lo estático com redução de movimento.
- Desktop com cabeçalho de 64 px, menu fixo de 240 px, centro flexível e painel contextual de 320 px aberto por padrão. Ao recolher o painel, ampliar a área central e manter o controle de reabertura acessível.

- Reservar abaixo da cena espaço para a timeline contextual quando houver mais de uma etapa. Exibir números, rótulos e etapa ativa em azul. A navegação manual e a sincronização com o painel ficam para a TASK-005.

### Responsividade aprovada

- A partir de 1280 px, usar as três colunas descritas acima.
- De 768 a 1279 px, iniciar com o menu recolhido e manter o painel contextual lateral.
- Abaixo de 768 px, usar uma coluna com cabeçalho compacto fixo, menu sobreposto acionado pelo botão hambúrguer e links sociais dentro do menu. Manter logo, idioma e tema no cabeçalho. Usar toda a largura disponível para a cena, permitir rolagem horizontal dentro da timeline e posicionar o painel recolhível abaixo dela.

## Fora do escopo
Domínio, navegação completa, tradução funcional, ilustrações e animações das cenas.

## Critérios de aceitação e como testar
Verificar as larguras de 320, 390, 767, 768, 1279, 1280 e 1440 px. Testar abertura e fechamento do menu por toque e teclado, com retorno de foco ao botão ao fechar.
Testar recolher e reabrir o painel pelo teclado, conferir o espaço recuperado pela cena e verificar o cursor com redução de movimento.
Conferir marca e cargo, destinos e nomes acessíveis dos links sociais, expansão de Projetos por teclado, legibilidade nos dois temas e ausência de rolagem horizontal em desktop e celular. Preservar /design-system. Rodar pnpm check, pnpm typecheck e pnpm build. Revisar o visual com o usuário.

## Aprovações por delegação
Layout responsivo aprovado. Primeira delegação autorizada para o Executor persistente `/root/biome`.

## Alterações e resultados dos testes
O Executor atualizou app/page.tsx e criou app/page.module.css. Passaram pnpm check, pnpm typecheck e pnpm build. A rota /design-system respondeu HTTP 200.

## Revisão, correções e pendências

O Planner repetiu check e typecheck e verificou no Chromium as sete larguras previstas, sem rolagem horizontal da página. Conferiu os temas, links, Projetos pelo teclado, abertura e fechamento do menu por toque e teclado, retorno do foco, cursor estático com redução de movimento e painel recolhível. Em 1440 px, a área central passou de 880 a 1200 px.

O pedido do usuário para avançar à TASK-005 foi interpretado como aprovação do layout. A janela de terminal é provisória. As cinco etapas são ilustrativas e PT indica o idioma atual.

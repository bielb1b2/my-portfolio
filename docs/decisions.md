# Decisões

## Fluxo de trabalho

O usuário aprova cada delegação e participa da revisão de mudanças importantes.
O Planner revisa as demais entregas. Assim, o usuário acompanha as decisões de maior impacto e pode deixar os detalhes técnicos com o Planner.

Os planos, as tarefas e as decisões ficam em Markdown no repositório para que outras sessões possam retomar o trabalho.

## Planner na sessão principal

O usuário conversa diretamente com o Planner. O AGENTS.md define esse papel para a sessão principal, que mantém os registros e delega a implementação ao Executor. O perfil planner.toml continua disponível para consultas separadas em modo somente leitura.

## Objetivo e conteúdo

O portfólio vai apresentar projetos e conhecimentos em português e inglês.
A ordem aprovada é apresentação inicial, Projetos, Sobre mim, Experiência, Tecnologias e Contato.
Projetos aparece logo após a apresentação por ser o foco do portfólio.
O Blog estará visível desde a primeira versão com o aviso “Em construção” em português e “Under construction” em inglês. Ainda não há artigos.

[Well-Kept Secrets](https://well-kept-secrets.vercel.app/) é a referência para os elementos visuais, animações, interações, navegação e tipografia.

## Navegação interativa em todo o portfólio

Escolhemos a opção B para que o visitante possa explorar qualquer seção diretamente, como na referência. No desktop, a navegação lateral permanece fixa e a cena central muda conforme a seleção. A adaptação para telas pequenas está registrada em Layout responsivo abaixo.

## Stack e animação

O foco de aprendizado é programação agêntica. Vamos trabalhar com tarefas pequenas e verificáveis, usando Next.js, TypeScript, Tailwind CSS, next-intl e pnpm.

As cenas terão perspectiva isométrica fixa, sem controles de câmera para o visitante. SVG permite desenhar e manipular cada elemento da cena. GSAP coordenará as sequências e transições. A primeira versão dispensa Three.js.

## Ambiente inicial

O .tool-versions fixa o Node 26.1.0 já instalado e o package.json registra pnpm 12.31.0 para reproduzir o ambiente validado. Na TASK-002, usamos ESLint 9 pela compatibilidade declarada dos plugins do Next.js. A TASK-002.1 o substituiu pelo Biome.

## Migração para Biome (TASK-002.1)

Substituímos ESLint 9 pelo Biome 2.6.12 para unificar lint, formatação e organização de imports. A configuração cobre os seis casos testados. Ao atualizar o Biome, revalidar a regra experimental useReactCompiler com Math.random() durante a renderização.

## Continuidade do Executor

Reutilizamos o mesmo Executor em tarefas sequenciais para preservar o contexto da implementação e facilitar o acompanhamento. Da TASK-003 à TASK-005, a sessão reutilizou `/root/biome`. Em uma nova sessão, o agente pode ter outro identificador. O histórico em Markdown mantém as decisões disponíveis entre sessões.

## Temas do portfólio

O usuário escolheu Retro Blue para manter o fundo quente da referência e Midnight Blue para o tema escuro. O azul identifica as ações nos dois temas. As cores estão registradas na [TASK-003](tasks/TASK-003.md).

## Tipografia

Escolhemos Space Mono em toda a interface, inclusive nos textos longos, para manter a identidade monoespaçada da referência nos dois temas e idiomas.

## Bordas e sombras

Escolhemos o estilo retrô mecânico para dar aos botões a sensação de uma tecla pressionada. A TASK-003 registra as medidas e o comportamento nos dois temas.

## Espaçamentos

Adotamos uma escala de 4 px com densidade compacta no desktop para manter mais itens visíveis e confortável no celular para facilitar o toque.

## Iconografia

Escolhemos Phosphor para manter os controles consistentes, com Duotone na navegação lateral. Os SVGs personalizados darão identidade própria às cenas isométricas.

## Interações

Usaremos transições CSS para dar resposta imediata aos controles e reservaremos o GSAP para cenas complexas. A redução de movimento preservará os sinais de foco, seleção e ação sem deslocamentos.

## Identidade profissional

Gabriel.dev se apresenta como Engenheiro de Software — Backend. O logo `gabriel.dev_` lembra um terminal pelo cursor no fim do nome. O domínio será decidido futuramente.

O cabeçalho terá o logo à esquerda e, à direita, idioma, tema, [GitHub](https://github.com/bielb1b2) e [LinkedIn](https://www.linkedin.com/in/gabrielvt-souza/). O menu lateral seguirá o estilo de um explorador de arquivos, com Projetos expansível para acessar cada trabalho diretamente.

O cursor azul do logo piscará suavemente para lembrar um terminal. No desktop, o cabeçalho terá 64 px de altura e o menu lateral 240 px de largura. O painel contextual de 320 px abrirá por padrão e poderá ser recolhido para ampliar a cena.

A sidebar seleciona a seção. A timeline abaixo da cena permite explorar as etapas da seção no ritmo do visitante, sem avanço automático. Ela só aparece quando há mais de uma etapa.

## Layout responsivo

Para preservar espaço para a cena, usamos três colunas a partir de 1280 px e recolhemos o menu entre 768 e 1279 px. Abaixo de 768 px, o menu sobreposto reúne navegação e redes sociais, e o painel de detalhes fica abaixo da cena e da timeline.

## Navegação e endereços

A TASK-005 usa parâmetros de busca para que cada seção e etapa tenha um endereço compartilhável e participe do histórico do navegador. A página inicial permanece em `/`. Somente Projetos mostra a timeline nesta fase, com etapas sobre este portfólio. As outras seções ganham etapas quando houver conteúdo real.

## Idioma na URL

Escolhemos o prefixo de rota (`/pt-BR`, `/en`) para os idiomas na TASK-006. É o padrão do `next-intl`, favorece SEO e gera links compartilháveis por idioma. A seção e a etapa continuam em parâmetros de busca.


## Continuar com SVG (sem Three.js)

Após a revisão da TASK-007.1, o usuário considerou usar Three.js para ter movimentação e zoom. Decidimos continuar com SVG: zoom e arrastar são possíveis alterando o `viewBox` ou uma transformação, o visual chapado e retrô com cores pelas variáveis dos temas é direto em SVG, e evitamos o peso e a complexidade do Three.js. Reavaliar se surgir a necessidade de girar a câmera livremente, muitos objetos ou modelos 3D mais ricos. Zoom e arrastar ficam para a TASK-007.3.

## Cuidado com `max-w-*` e os tokens de espaçamento

O tema do Tailwind define `--spacing-xs` a `--spacing-3xl` em `app/globals.css`. Por isso, classes como `max-w-md` e `max-w-xl` não usam a largura de contêiner padrão do Tailwind, e sim esses espaçamentos: `max-w-xl` gera `max-width: 24px` (confirmado no CSS compilado em `.next`). Na TASK-007.2, isso deixou a cena isométrica com 24 px de largura. Para larguras de contêiner, usar valores explícitos (por exemplo `max-w-[36rem]`) ou nomes que não colidem, como `max-w-7xl`.

## Cena com arrastar, sem zoom e com peças de tamanho parecido

Depois de ver as peças na demonstração, o usuário revisou a ideia de câmera: não haverá zoom nem rotação. O visitante poderá apenas arrastar a cena (TASK-007.5), e as peças dentro da grade terão tamanhos parecidos para ficarem legíveis na mesma escala. Escolhemos uma variação leve de altura, até cerca de 1,4 (cubo 1,0 como referência), mantendo todas na base de uma célula (TASK-007.4). Isso substitui a decisão anterior de "sem controles de câmera para o visitante" apenas quanto ao arrastar; a perspectiva continua fixa. A mensagem de decisão sobre o zoom registrada acima, na seção sobre continuar com SVG, deixa de se aplicar.

## Peças SVG são exemplos

Servidor, terminal, bloco, plataforma e conexão (TASK-007 a 007.5) são peças de exemplo que validam a projeção, a grade e as interações. Cada página e cena do portfólio provavelmente vai precisar de peças novas. As bases (`lib/isometric/`, `Block`, `Platform`, `Connection`, `IsoGrid`, `IsoCanvas` e `Pannable`) são o que se reaproveita, e novas peças devem ser criadas a partir delas, com alturas parecidas e base de uma célula.

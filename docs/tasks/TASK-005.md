# TASK-005 — Navegação entre seções e etapas

Estado — concluída

## Objetivo e escopo

Tornar funcional a navegação do layout aprovado em desktop e celular. A sidebar seleciona Início, Projetos, Sobre mim, Experiência, Tecnologias, Blog e Contato. A área central, o caminho no topo e o painel contextual mostram a seção ativa. Projetos mantém o item expansível e permite selecionar o único projeto conhecido, este portfólio. O Blog apresenta “Em construção”.

Guardar a seção e a etapa na URL para permitir copiar o endereço e usar Voltar e Avançar do navegador. A sugestão técnica é usar parâmetros de busca com identificadores estáveis, como `?section=projects&step=overview`, mantendo `/` como Início. URLs inválidas devem abrir Início sem erro.

A timeline passa a controlar apenas as etapas com conteúdo disponível. Para este portfólio, usar duas etapas verificáveis, Visão geral e Como foi feito. Etapas inexistentes em outras seções não devem ser simuladas. Botões Anterior e Próximo e seleção direta levam à etapa correspondente sem avanço automático. A descrição contextual acompanha a etapa.

## Fora do escopo

Conteúdo biográfico ou profissional ainda não fornecido, projetos adicionais, tradução funcional, ilustrações SVG, GSAP, animações das cenas e rotas individuais por projeto. Preservar `/design-system`.

## Critérios de aceitação e como testar

- Cada seção responde ao clique, toque e teclado, atualizando seleção, caminho, conteúdo central e painel.
- Selecionar uma seção pelo menu móvel fecha o menu e devolve foco a um elemento útil do conteúdo.
- A URL representa a seleção e funciona após recarregar, copiar e navegar pelo histórico.
- Timeline aparece apenas para seções com mais de uma etapa. Indica etapa atual e permite seleção direta, Anterior e Próximo, inclusive por teclado.
- Conteúdo provisório é identificado como tal, sem atribuir experiências ou projetos desconhecidos a Gabriel.
- A interface mantém os dois temas e não cria rolagem horizontal da página em 320, 390, 768, 1280 e 1440 px.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.

## Aprovações por delegação

Delegação aprovada pelo usuário. Executor reutilizado `/root/biome`.

## Alterações e resultados dos testes

O Executor atualizou `app/page.tsx` e `app/page.module.css` e criou `app/sections.ts`. Passaram `pnpm check`, `pnpm typecheck`, `pnpm build` e as verificações isoladas de URL. A rota `/design-system` foi preservada.

## Revisão, correções e pendências

O Planner testou no Chromium as seções Projetos e Blog, as duas etapas de Projetos, Voltar, Anterior, Próximo, URL inválida e ausência de rolagem horizontal em 320, 390, 768, 1280 e 1440 px. Repetiu `pnpm check` e `pnpm typecheck`. A decisão de usar parâmetros de busca foi proposta na tarefa e aprovada na delegação. Sem correções pendentes.

# TASK-006 — Configurar os idiomas

Estado — concluída

## Objetivo e escopo

Adicionar português (pt-BR) e inglês (en) ao portfólio com `next-intl`, conforme a stack aprovada. O idioma fica no prefixo da rota (`/pt-BR`, `/en`), decisão A do usuário. O botão de idioma do cabeçalho passa a funcionar e preserva a seção e a etapa atuais (parâmetros de busca da TASK-005).

- Instalar e configurar o `next-intl` seguindo a documentação do Next.js instalada em `node_modules/next/dist/docs/`, porque esta versão tem mudanças em relação ao que se conhece.
- Mover os textos fixos da interface e o conteúdo provisório de `app/sections.ts` para mensagens `pt-BR` e `en`.
- Mostrar o aviso do Blog como "Em construção" em português e "Under construction" em inglês.
- Atualizar o atributo `lang` do HTML conforme o idioma.
- `/` leva ao idioma padrão (pt-BR). Preservar `/design-system`.

## Fora do escopo

Conteúdo novo (bio, experiência, projetos), ilustrações SVG, GSAP, animações, detecção automática pelo navegador e qualquer mudança no visual aprovado.

## Critérios de aceitação e como testar

- Trocar o idioma mantém a seção e a etapa. O endereço funciona após recarregar, copiar e navegar pelo histórico.
- Nenhum texto fixo em português aparece no modo inglês, nem o contrário.
- `/` abre o idioma padrão sem erro. Idioma ou parâmetros inválidos não geram erro.
- Os dois temas e a ausência de rolagem horizontal em 320, 390, 768, 1280 e 1440 px continuam valendo.
- Passam `pnpm check`, `pnpm typecheck` e `pnpm build`.
- Teste visual no navegador feito pelo usuário.

## Aprovações por delegação

Aprovada pelo usuário em 2026-12-28, com a decisão A (prefixo de rota). Executor: subagente `executor` (Claude Code), criado nesta sessão e reutilizado nas próximas tarefas.

## Alterações e resultados dos testes

O Executor adicionou `next-intl` 4.17.5 e criou `proxy.ts` (o Next 16 usa proxy no lugar de middleware), `next.config.ts`, `i18n/` (routing, request, navigation), `messages/pt-BR.json` e `messages/en.json` e `app/design-system/layout.tsx`. Moveu `layout.tsx`, `page.tsx`, `page.module.css` e `sections.ts` para `app/[locale]/`. Rotas: `/pt-BR` e `/en`, com `/` redirecionando para `/pt-BR`. O seletor de idioma preserva `section` e `step`.

Passaram `pnpm check`, `pnpm typecheck` e `pnpm build`, e um teste com `next start` e `curl` (redirecionamento, `lang` correto, parâmetros inválidos e `/design-system` com 200). O Executor não abriu navegador.

## Revisão, correções e pendências

O Planner repetiu `pnpm check` e `pnpm typecheck` (passaram) e conferiu os arquivos novos. Observações do Executor para o teste: o link de idioma só reflete seção e etapa após a hidratação; os comandos do terminal foram traduzidos no inglês (`cat profile.md` etc.); `/xx` redireciona para `/pt-BR/xx` e deve dar 404. Teste visual do usuário: tudo funcionou. Sem correções pendentes.

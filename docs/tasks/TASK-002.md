# TASK-002 — Inicializar o projeto

Estado — concluída

## Objetivo e escopo
Fixar nodejs 26.1.0 no .tool-versions do asdf. Configurar Next.js com App Router, TypeScript, Tailwind CSS e ESLint na raiz. Usar o pnpm já instalado (se necessário, executar `source ~/.zshrc`), registrar a versão e gerar pnpm-lock.yaml. Criar uma página mínima para verificar a configuração.

## Fora do escopo
Preservar README.md, docs, AGENTS.md e .codex. Deixar identidade visual, navegação, next-intl, SVG e GSAP para as próximas tarefas.

## Critérios de aceitação e como testar
Validar instalação com lockfile congelado, lint, checagem de tipos e build. Iniciar o servidor e verificar que a rota / responde com HTTP 200 e o conteúdo esperado. Conferir os arquivos alterados.

## Aprovações por delegação
Usuário aprovou a primeira delegação com .tool-versions.

## Alterações e resultados dos testes
O Executor configurou Next.js 16.5.3, TypeScript, Tailwind e ESLint. Passaram instalação congelada, verificação de dependências, lint, tipos e build. A rota / respondeu HTTP 200 com “Meu portfólio”. Servidor de teste encerrado.

## Revisão, correções e pendências

O Planner revisou os arquivos e o HTML gerado, conferiu o asdf e a preservação dos arquivos anteriores, e repetiu lint, tipos e verificação de dependências. Critérios atendidos. ESLint 9.39.5 está descontinuado. Revisar a migração quando os plugins declararem suporte ao ESLint 10.

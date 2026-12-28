# TASK-002.1 — Migrar para Biome

Estado — concluída

## Objetivo e escopo
Substituir ESLint por Biome, configurar lint, formatação, imports e scripts. O Planner atualizará AGENTS.md.

## Fora do escopo
Mudanças visuais ou funcionais.

## Critérios de aceitação e como testar
Validar hook condicional, imagem sem alt, uso de img, componente cliente assíncrono, script síncrono e função impura na renderização. Verificar check, tipos, build e integridade de app/.

## Aprovações por delegação
Usuário aprovou a primeira delegação da TASK-002.1.

## Alterações e resultados dos testes
O Executor substituiu ESLint por Biome 2.6.12 em package.json e pnpm-lock.yaml, removeu eslint.config.mjs e criou biome.json. O Planner atualizou AGENTS.md. Passaram instalação congelada, lint, check, tipos e build.

## Revisão, correções e pendências

O Planner confirmou as seis regras em exemplos temporários separados, repetiu lint, check e tipos e verificou a integridade de app/ por SHA-256. A regra useReactCompiler é experimental.

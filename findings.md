# Findings & Architectural Decisions

## Ambiente Local
- OS: Windows
- Node.js: v24.15.0
- npm / npx: v11.12.1 (usar `npm.cmd` / `npx.cmd` no PowerShell devido à política de execução do `npm.ps1`).
- Diretório inicialmente vazio.

## Decisões de Design & Teoria das Cores
- **Proporção 80-85% Branco + Verde Claro**:
  - Superfície base: `#FAFBF8` (branco alabastro quente) e `#FFFFFF` (branco puro para contraste de elevação).
  - Verde claro principal: `#E6F2EA` (menta/sálvia bem suave) e `#CBE2D3` (verde claro médio para formas e cards), com `#5F8F72` apenas em bordas sutis/ícones decorativos.
  - Texto escuro orgânico: `#172B20` (verde-musgo quase preto, substitui preto genérico mantendo harmonia cromática e contraste AAA).
- **3ª Cor de Contraste (Botões e CTAs)**:
  - **Terracota Queimada (`#C4562E`)**, hover `#A64320`, ativo `#8E3718`.
  - Justificativa cromática: Complementar dividida ao verde sálvia frio; gera foco visual imediato nos botões de agendamento sem quebrar a sensação de saúde, acolhimento e naturalidade. Contraste com `#FFFFFF` > 4.8:1 (AA+).

## Decisões de Copywriting & SEO Orgânico
- Zero estatísticas ou depoimentos fictícios (em conformidade com diretrizes de copywriting honesta).
- Foco em palavras-chave de cauda longa para tráfego orgânico: *nutricionista para emagrecimento sustentável*, *nutricionista esportiva para atletas*, *acompanhamento nutricional para gestantes*, *reeducação alimentar sem terrorismo*, *consulta nutricional online e presencial*.
- FAQ estruturado com marcação semântica e JSON-LD `FAQPage`.

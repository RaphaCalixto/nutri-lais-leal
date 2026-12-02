# Task Plan — Landing Page Nutricionista Lais Leal

## Escopo Validado
- **Stack**: Next.js (App Router) + Tailwind CSS + GSAP (`@gsap/react`, `ScrollTrigger`) + Framer Motion (`framer-motion`) + Lucide Icons
- **Objetivo**: Landing page de alta conversão e SEO orgânico para a nutricionista Lais Leal
- **Paleta (3 cores)**:
  - ~80-85% Branco Alabastro (`#FAFBF8` / `#FFFFFF`) + Verde Claro Sálvia/Menta (`#E8F3EC` / `#D6EBDD` / `#78A88B`)
  - ~15-20% Terracota Queimada (`#C4562E`) para CTAs, botões e micro-acentos estratégicos
- **Serviços**: Atletas, Gestantes, Emagrecimento Sustentável, Pessoas "Normais" / Rotina Real, Saúde Clínica & Intestino, Online/Presencial
- **Diferenciais**: Cards animados em formatos geométricos distintos + técnicas variadas de scrolling (parallax multi-camada, marquee reativo, batch reveal, pinned scrollytelling)

### Phase 1: Planejamento & Scaffolding Next.js
**Status:** complete
- Criar `task_plan.md`, `findings.md` e `progress.md`.
- Inicializar projeto Next.js (TypeScript, Tailwind CSS, App Router) na raiz do workspace.
- Instalar `gsap`, `@gsap/react`, `framer-motion` e `lucide-react`.

### Phase 2: Design System, Tipografia & SEO Técnico
**Status:** complete
- Configurar fontes (`Fraunces`, `Plus Jakarta Sans`, `JetBrains Mono`) em `layout.tsx`.
- Configurar variáveis CSS da paleta 3 cores + texturas orgânicas em `globals.css`.
- Configurar metadados SEO, OpenGraph, `sitemap.ts`, `robots.ts` e JSON-LD (`Nutritionist` + `FAQPage`).

### Phase 3: Hero Dimensional & Técnicas de Scrolling
**Status:** complete
- Construir `Navbar.tsx` com barra de progresso de scroll.
- Construir `HeroSection.tsx` com parallax multi-camada (GSAP ScrollTrigger) e arte editorial SVG/CSS botânica.
- Construir `MarqueeStrip.tsx` reativo à velocidade do scroll.

### Phase 4: Cards Animados em Formatos Diferentes & Triagem
**Status:** complete
- Construir `ServicesSection.tsx` com 6 cards em formatos geométricos variados (arco, chanfrado, folha orgânica, editorial largo, cápsula, janela modular) e animações individuais + `ScrollTrigger.batch`.
- Construir `InteractiveQuizSection.tsx` para pré-triagem e geração de mensagem personalizada para WhatsApp.

### Phase 5: Pinned Scrollytelling, Sobre & FAQ SEO
**Status:** complete
- Construir `MethodologyPinnedSection.tsx` com `pin: true` no desktop e fluxo acessível no mobile / `prefers-reduced-motion`.
- Construir `AboutSection.tsx` e `FaqSeoSection.tsx` com copy estratégica para tráfego orgânico.
- Construir `FinalCtaFooter.tsx` e `FloatingWhatsApp.tsx`.

### Phase 6: Verificação de Build, Lint & UI
**Status:** complete
- Rodar `npm.cmd run build` e `npm.cmd run lint`.
- Verificar renderização no navegador (desktop, mobile e scroll states) caso disponível, ou validação completa de runtime local.

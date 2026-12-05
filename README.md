# Dra. Laís Leal — Nutricionista (CRN-3 71644)

Landing page institucional e de alta conversão desenvolvida para a nutricionista **Laís Leal** (`@nutrilaisleal`), com foco em **tráfego orgânico (SEO técnico + Schema JSON-LD)**, identidade visual editorial botânica e múltiplas técnicas de scrolling interativo.

---

## Capturas de Tela

### 1. Hero — Retrato Recortado, Marca d'Água Tipográfica & Card Instagram
![Hero da landing page Laís Leal Nutricionista](docs/screenshots/01-hero.png)

### 2. Faixa Animada 1 Linha & Método Lais Leal (Scrollytelling Horizontal)
![Método Lais Leal em trilho horizontal animado](docs/screenshots/02-metodo-horizontal.png)

### 3. Especialidades — Cards Animados em Formatos Distintos & Banner Final
![Cards animados em formatos distintos](docs/screenshots/03-especialidades.png)

### 4. Triagem Interativa por Objetivo
![Triagem interativa de objetivos nutricionais](docs/screenshots/04-triagem.png)

### 5. Avaliações Reais do Google (15 Avaliações com Fotos Reais · 5,0 ★)
![Seção de avaliações reais do Google](docs/screenshots/05-avaliacoes-google.png)

### 6. CTA Final com Frutas, Rodapé Verde Botânico & WhatsApp
![CTA final e rodapé](docs/screenshots/06-rodape-whatsapp.png)

### 7. Responsividade Mobile (`390×844`)
<img src="docs/screenshots/07-mobile-hero.png" alt="Versão Mobile" width="320" />

---

## Stack & Arquitetura

- **Framework:** Next.js 16 (App Router + Turbopack + TypeScript)
- **Estilização:** Tailwind CSS v4 + Paleta de 3 Cores (~85% Branco Alabastro `#FAFBF8` e Verde Claro Sálvia `#E3F0E7` + Verde Esmeralda `#1F7953` para botões e contrastes)
- **Tipografia:** `Fraunces` (Display), `Plus Jakarta Sans` (Corpo), `JetBrains Mono` (Etiquetas e metadados)
- **Animações & Scroll:** GSAP (`@gsap/react`, `ScrollTrigger` com `pin`, `scrub`, `batch` e `matchMedia`) + Framer Motion
- **SEO Técnico:** Metadata OpenGraph/Twitter, `sitemap.xml`, `robots.txt` e JSON-LD (`MedicalBusiness` com `AggregateRating` + `FAQPage`)

---

## Executando Localmente

```bash
# Instalar dependências
npm install

# Rodar em desenvolvimento
npm run dev

# Verificar lint e build de produção
npm run lint
npm run build
npm run start
```

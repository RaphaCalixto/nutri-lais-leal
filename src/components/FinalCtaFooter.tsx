"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowRight, Leaf, Mail, MessageCircle, Star } from "lucide-react";
import {
  CONTACT_EMAIL,
  CRN_LABEL,
  GOOGLE_REVIEWS_URL,
  INSTAGRAM_HANDLE,
  INSTAGRAM_URL,
  buildWhatsAppLink,
} from "@/lib/nutrition-data";

/** Ícone vetorial do Instagram reutilizado no rodapé */
function InstagramIcon({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

export function FinalCtaFooter() {
  const ctaLink = buildWhatsAppLink(
    "Olá Lais! Quero agendar minha consulta nutricional. Quais são os próximos horários?"
  );

  return (
    <>
      {/* Seção Final de CTA com Lais Leal segurando frutas (igual referência) */}
      <section className="relative bg-[#eff6f1] pt-24 pb-20 sm:pt-32 sm:pb-24 overflow-x-clip">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="relative rounded-[28px] bg-[#cde4d4] px-7 py-12 sm:px-14 sm:py-14 shadow-botanical">
            {/* Marca d'água sutil dentro do card verde claro */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 overflow-hidden rounded-[28px] select-none flex items-center justify-center"
            >
              <span className="font-display italic text-[14rem] sm:text-[19rem] leading-none text-white/35 translate-x-10">
                L
              </span>
            </div>

            <div className="relative grid items-center gap-8 lg:grid-cols-12">
              {/* Texto à esquerda */}
              <div className="lg:col-span-6 space-y-5 z-10">
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl lg:text-[2.85rem] leading-[1.12]">
                  Pronta para dar
                  <br />o{" "}
                  <span className="italic font-normal text-[#1f7953]">
                    próximo passo?
                  </span>
                </h2>

                <p className="max-w-md text-sm leading-relaxed text-[#2f4d3b] sm:text-base">
                  Agende sua consulta e dê o primeiro passo para uma vida mais{" "}
                  <strong className="font-semibold text-[#102418]">
                    leve e equilibrada
                  </strong>
                  .
                </p>

                <div className="pt-2">
                  <motion.a
                    href={ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.03, y: -2 }}
                    whileTap={{ scale: 0.97 }}
                    transition={{ type: "spring", stiffness: 400, damping: 24 }}
                    className="inline-flex items-center gap-4 rounded-full bg-[#102418] pl-7 pr-2.5 py-2.5 text-sm font-semibold text-white shadow-botanical transition-colors hover:bg-[#1f7953]"
                  >
                    <span>Agendar consulta</span>
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#cde4d4] text-[#102418]">
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </motion.a>
                </div>
              </div>

              {/* Foto transparente da Lais Leal com bowl de frutas transbordando no topo */}
              <div className="lg:col-span-6 relative flex justify-center lg:justify-end -mb-12 sm:-mb-14 lg:-mt-28">
                <div className="relative w-full max-w-[430px] aspect-[1024/856]">
                  <Image
                    src="/images/lais-leal-frutas.png"
                    alt="Dra. Laís Leal Nutricionista segurando tigela com frutas frescas"
                    fill
                    sizes="(max-width: 1024px) 90vw, 430px"
                    className="object-contain object-bottom drop-shadow-[0_14px_24px_rgba(16,36,24,0.16)]"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Rodapé sólido verde-botânico escuro na nossa paleta (sem endereço físico) */}
      <footer className="bg-[#102418] text-[#e3f0e7] pt-16 pb-10">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="grid gap-10 md:grid-cols-12">
            {/* Coluna 1: Identidade & Redes */}
            <div className="md:col-span-5 space-y-5">
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f7953]/30 border border-[#1f7953]/60 text-[#cde4d4]">
                  <Leaf className="h-5 w-5" aria-hidden="true" />
                </span>
                <div className="leading-tight">
                  <span className="block font-display text-xl font-semibold text-white">
                    Dra. Laís Leal
                  </span>
                  <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#a9d0b7]">
                    Nutrição Clínica & Esportiva
                  </span>
                </div>
              </div>

              <p className="max-w-sm text-sm leading-relaxed text-[#a9d0b7]">
                Acompanhamento nutricional individualizado e baseado em evidências
                para você conquistar saúde, energia e alta performance.
              </p>

              <div className="flex items-center gap-3 pt-1">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da Dra. Laís Leal"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f7953]/25 border border-[#1f7953]/50 text-[#e3f0e7] transition-colors hover:bg-[#1f7953] hover:text-white"
                >
                  <InstagramIcon className="h-4 w-4" />
                </a>
                <a
                  href={ctaLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da Dra. Laís Leal"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f7953]/25 border border-[#1f7953]/50 text-[#e3f0e7] transition-colors hover:bg-[#1f7953] hover:text-white"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={GOOGLE_REVIEWS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Avaliações no Google"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f7953]/25 border border-[#1f7953]/50 text-[#e3f0e7] transition-colors hover:bg-[#1f7953] hover:text-white"
                >
                  <Star className="h-4 w-4" aria-hidden="true" />
                </a>
              </div>
            </div>

            {/* Coluna 2: Navegação */}
            <div className="md:col-span-3 space-y-4">
              <span className="block font-display text-base font-semibold text-white">
                Navegação
              </span>
              <ul className="space-y-2.5 text-sm text-[#a9d0b7]">
                <li>
                  <a href="#topo" className="hover:text-white transition-colors">
                    Início
                  </a>
                </li>
                <li>
                  <a href="#metodo" className="hover:text-white transition-colors">
                    Como Funciona
                  </a>
                </li>
                <li>
                  <a href="#servicos" className="hover:text-white transition-colors">
                    Especialidades
                  </a>
                </li>
                <li>
                  <a href="#triagem" className="hover:text-white transition-colors">
                    Triagem Interativa
                  </a>
                </li>
                <li>
                  <a href="#sobre" className="hover:text-white transition-colors">
                    Sobre Mim
                  </a>
                </li>
                <li>
                  <a href="#avaliacoes" className="hover:text-white transition-colors">
                    Avaliações
                  </a>
                </li>
                <li>
                  <a href="#faq" className="hover:text-white transition-colors">
                    Dúvidas Frequentes
                  </a>
                </li>
              </ul>
            </div>

            {/* Coluna 3: Atendimento (sem endereço físico) */}
            <div className="md:col-span-4 space-y-4">
              <span className="block font-display text-base font-semibold text-white">
                Atendimento
              </span>
              <ul className="space-y-3 text-sm text-[#a9d0b7]">
                <li className="flex items-center gap-2.5">
                  <MessageCircle className="h-4 w-4 shrink-0 text-[#4c7c5e]" aria-hidden="true" />
                  <a
                    href={ctaLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    (11) 91790-8668 · WhatsApp
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <Mail className="h-4 w-4 shrink-0 text-[#4c7c5e]" aria-hidden="true" />
                  <a
                    href={`mailto:${CONTACT_EMAIL}`}
                    className="hover:text-white transition-colors"
                  >
                    {CONTACT_EMAIL}
                  </a>
                </li>
                <li className="flex items-center gap-2.5">
                  <InstagramIcon className="h-4 w-4 shrink-0 text-[#4c7c5e]" />
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-white transition-colors"
                  >
                    {INSTAGRAM_HANDLE}
                  </a>
                </li>
                <li className="pt-1 text-xs text-[#a9d0b7]/80">
                  Consultas Online (Brasil e Exterior) e Presenciais mediante agendamento.
                </li>
              </ul>
            </div>
          </div>

          {/* Barra inferior */}
          <div className="mt-12 flex flex-col gap-3 border-t border-[#2f4d3b]/70 pt-6 text-xs text-[#a9d0b7]/80 sm:flex-row sm:items-center sm:justify-between">
            <span>
              © 2026 Dra. Laís Leal Nutricionista. Todos os direitos reservados. {CRN_LABEL}.
            </span>
            <span className="font-mono text-[11px] uppercase tracking-wider text-[#cde4d4]">
              Desenvolvido por{" "}
              <a
                href="https://www.instagram.com/rapha_calixto/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-white hover:text-[#a9d0b7] underline decoration-[#1f7953] underline-offset-4"
              >
                @rapha_calixto
              </a>
            </span>
          </div>
        </div>
      </footer>
    </>
  );
}

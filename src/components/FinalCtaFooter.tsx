"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, MessageCircle } from "lucide-react";
import {
  CRN_LABEL,
  INSTAGRAM_HANDLE,
  buildWhatsAppLink,
} from "@/lib/nutrition-data";

export function FinalCtaFooter() {
  const ctaLink = buildWhatsAppLink(
    "Olá Lais! Quero agendar minha consulta nutricional. Quais são os próximos horários?"
  );

  return (
    <footer className="relative overflow-hidden border-t border-[#cde4d4] pt-20 pb-12">
      {/* Wallpaper 4K de frutas com filtro de escurecimento em verde da paleta */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        <Image
          src="/images/frutas-4k.jpg"
          alt="Wallpaper 4K com frutas frescas e coloridas"
          fill
          sizes="100vw"
          quality={95}
          className="object-cover brightness-[0.78] contrast-[1.05]"
        />
        <div className="absolute inset-0 bg-[#1f7953]/35 mix-blend-multiply" />
        <div className="absolute inset-0 bg-[#cde4d4]/25" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        {/* Bloco Chamfered no mesmo verde dos botões (#1F7953) com degradê */}
        <div
          className="card-chamfer relative overflow-hidden px-8 py-12 sm:px-14 sm:py-16 text-white shadow-botanical"
          style={{
            background:
              "radial-gradient(circle at 86% 24%, rgba(169, 208, 183, 0.28), transparent 46%), linear-gradient(135deg, #16593d 0%, #1f7953 52%, #299165 100%)",
          }}
        >
          <div className="relative flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl space-y-5">
              <span className="block font-mono text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e3f0e7]">
                PRIMEIRA CONSULTA · DRA. LAIS LEAL
              </span>

              <h2 className="font-display text-4xl font-medium tracking-tight text-white sm:text-5xl lg:text-[3.35rem] leading-[1.08]">
                Uma avaliação nutricional completa em 60 minutos leves.
              </h2>

              <p className="max-w-xl text-sm leading-relaxed text-[#eff6f1] sm:text-base">
                Receba leitura de exames, planejamento personalizado e seu plano
                alimentar vivo no aplicativo, presencialmente no consultório ou por
                teleconsulta online.
              </p>
            </div>

            <div className="shrink-0">
              <motion.a
                href={ctaLink}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                whileTap={{ scale: 0.97 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#fafbf8] px-7 py-4 text-sm font-semibold text-[#102418] shadow-md transition-colors hover:bg-white"
              >
                Solicitar Horário
                <ArrowUpRight className="h-4 w-4 text-[#1f7953]" aria-hidden="true" />
              </motion.a>
            </div>
          </div>
        </div>

        {/* Rodapé discreto e semântico sobre o fundo de frutas */}
        <div className="mt-12 flex flex-col gap-6 rounded-2xl bg-[#fafbf8]/92 backdrop-blur-md border border-[#cde4d4] px-6 py-5 text-xs text-[#2f4d3b] shadow-botanical md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <span className="block font-display text-base font-semibold text-[#102418]">
              Lais Leal Nutricionista · {CRN_LABEL}
            </span>
            <span className="block">
              © 2026 Todos os direitos reservados. Conteúdo informativo.
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-5 font-medium">
            <span className="inline-flex items-center gap-1.5 text-[#102418]">
              <MapPin className="h-3.5 w-3.5 text-[#1f7953]" aria-hidden="true" />
              Presencial & Online
            </span>
            <a
              href={ctaLink}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-[#102418] hover:text-[#1f7953] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5 text-[#1f7953]" aria-hidden="true" />
              WhatsApp
            </a>
            <span className="inline-flex items-center gap-1.5 font-mono text-[#102418]">
              {INSTAGRAM_HANDLE}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}

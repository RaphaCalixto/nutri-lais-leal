"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowDownRight, CalendarCheck, Sparkles, CheckCircle2 } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 28,
          opacity: 0,
          duration: 0.9,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(".hero-pattern-layer", {
          y: -45,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.8,
          },
        });

        gsap.to(".hero-layer-photo", {
          y: -80,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.6,
          },
        });

        gsap.to(".hero-float-top", {
          y: -120,
          x: 12,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });

        gsap.to(".hero-float-bottom", {
          y: -60,
          x: -14,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.5,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const ctaUrl = buildWhatsAppLink(
    "Olá Lais! Gostaria de saber mais sobre seu acompanhamento nutricional e horários disponíveis."
  );

  return (
    <section
      id="topo"
      ref={containerRef}
      className="relative overflow-hidden bg-[#fafbf8] pt-28 pb-20 sm:pt-36 sm:pb-28"
    >
      {/* Fundo com padrão sutil de ícones line-art de frutas (conforme referência) */}
      <div
        aria-hidden="true"
        className="hero-pattern-layer hero-fruit-pattern pointer-events-none absolute -inset-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] h-[520px] w-[520px] rounded-full bg-[#e3f0e7]/65 blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Copy */}
          <div className="lg:col-span-6 space-y-7">
            <div className="hero-stagger inline-flex items-center gap-2 rounded-full border border-[#a9d0b7] bg-[#e3f0e7]/95 px-4 py-1.5 text-xs font-medium text-[#102418] backdrop-blur-sm">
              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#1f7953] text-white">
                <Sparkles className="h-3 w-3" aria-hidden="true" />
              </span>
              <span className="font-mono uppercase tracking-[0.14em]">
                Nutrição Clínica, Esportiva & Materno-Infantil
              </span>
            </div>

            <h1 className="hero-stagger font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#102418] sm:text-5xl lg:text-[3.65rem]">
              Nutrição real para o{" "}
              <span className="italic font-normal text-[#2f4d3b]">seu corpo</span>,{" "}
              <span className="underline decoration-[#1f7953] decoration-4 underline-offset-8">
                seu treino
              </span>{" "}
              e a sua rotina.
            </h1>

            <p className="hero-stagger max-w-xl text-base leading-relaxed text-[#102418]/85 sm:text-lg">
              Acompanhamento nutricional individualizado com a{" "}
              <strong className="font-semibold text-[#102418]">Dra. Lais Leal</strong>{" "}
              para quem busca emagrecimento sustentável, performance esportiva para atletas,
              cuidado seguro na gestação ou simplesmente comer melhor todos os dias — com
              ciência aplicada e comida de verdade.
            </p>

            <div className="hero-stagger flex flex-col gap-3.5 sm:flex-row sm:items-center">
              <motion.a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="inline-flex items-center justify-center gap-2.5 rounded-full bg-[#1f7953] px-7 py-4 text-base font-semibold text-white shadow-cta transition-colors hover:bg-[#175e40]"
              >
                <CalendarCheck className="h-5 w-5" aria-hidden="true" />
                Agendar Minha Consulta
              </motion.a>

              <a
                href="#servicos"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-[#a9d0b7] bg-white/95 px-6 py-4 text-sm font-semibold text-[#102418] transition-colors hover:bg-[#e3f0e7]"
              >
                Conhecer Especialidades
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#1f7953] text-white">
                  <ArrowDownRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>

            <ul className="hero-stagger grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-3 text-xs font-medium text-[#2f4d3b]">
              <li className="flex items-center gap-2 rounded-xl bg-white/95 border border-[#cde4d4] px-3 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1f7953]" aria-hidden="true" />
                <span>Online & Presencial</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-white/95 border border-[#cde4d4] px-3 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1f7953]" aria-hidden="true" />
                <span>Plano no Aplicativo</span>
              </li>
              <li className="flex items-center gap-2 rounded-xl bg-white/95 border border-[#cde4d4] px-3 py-2.5 shadow-sm">
                <CheckCircle2 className="h-4 w-4 shrink-0 text-[#1f7953]" aria-hidden="true" />
                <span>Leitura de Exames</span>
              </li>
            </ul>
          </div>

          {/* Coluna Direita: Foto da Dra. Laís Leal */}
          <div className="relative lg:col-span-6">
            <div className="relative mx-auto max-w-lg lg:max-w-none">
              <div
                aria-hidden="true"
                className="absolute -inset-4 rounded-[48px_16px_48px_16px] bg-[#e3f0e7]/95 border border-[#cde4d4]"
              />

              <div className="hero-layer-photo relative overflow-hidden rounded-t-[160px] rounded-b-[32px] border-2 border-white bg-[#eff6f1] shadow-botanical aspect-[4/4.6]">
                <Image
                  src="/images/lais-leal.jpg"
                  alt="Dra. Laís Leal Nutricionista — Atendimento clínico, esportivo e materno-infantil"
                  fill
                  priority
                  sizes="(max-width: 1024px) 92vw, 45vw"
                  className="object-cover object-top"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#102418]/20 via-transparent to-transparent"
                />
              </div>

              <div className="hero-float-top absolute -top-3 right-0 sm:-right-6 max-w-[235px] rounded-[24px_8px_24px_8px] border border-[#cde4d4] bg-white/95 backdrop-blur-md p-4 shadow-botanical">
                <span className="inline-block rounded-full bg-[#1f7953] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-[0.14em] text-white font-semibold">
                  Cada fase importa
                </span>
                <p className="mt-2 text-xs leading-relaxed font-medium text-[#102418]">
                  Atletas, gestantes, emagrecimento e rotina corrida em planos únicos.
                </p>
              </div>

              <div className="hero-float-bottom absolute -bottom-5 left-2 sm:-left-6 max-w-[260px] rounded-full border border-[#a9d0b7] bg-[#e3f0e7]/95 backdrop-blur-md px-5 py-3 shadow-botanical flex items-center gap-3">
                <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#1f7953] text-white text-xs font-mono font-bold">
                  1:1
                </span>
                <div className="leading-snug">
                  <span className="block text-xs font-bold text-[#102418]">
                    100% Individualizado
                  </span>
                  <span className="block text-[11px] text-[#2f4d3b]">
                    Sem dietas de gaveta
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

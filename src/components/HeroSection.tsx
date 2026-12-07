"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowRight, BadgeCheck, Leaf } from "lucide-react";
import { CRN_LABEL, INSTAGRAM_HANDLE, buildWhatsAppLink } from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function HeroSection() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.from(".hero-stagger", {
          y: 24,
          opacity: 0,
          duration: 0.85,
          stagger: 0.1,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.from(".hero-portrait", {
          y: 36,
          opacity: 0,
          duration: 1,
          ease: "power3.out",
          clearProps: "transform",
        });

        gsap.to(".hero-watermark", {
          x: -24,
          ease: "none",
          scrollTrigger: {
            trigger: containerRef.current,
            start: "top top",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: containerRef }
  );

  const ctaUrl = buildWhatsAppLink(
    "Olá Lais! Gostaria de agendar minha consulta nutricional."
  );

  return (
    <section
      id="topo"
      ref={containerRef}
      className="relative overflow-hidden bg-[#eff6f1] pt-28 sm:pt-32"
    >
      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-end gap-4 md:gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Coluna Esquerda: Copy editorial minimalista conforme referência */}
          <div className="lg:col-span-6 pb-2 md:pb-16 lg:pb-24 space-y-6">
            <div className="hero-stagger flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#a9d0b7] bg-[#e3f0e7] text-[#1f7953]">
                <Leaf className="h-5 w-5" aria-hidden="true" />
              </span>
              <div className="leading-tight">
                <span className="block font-display text-base font-semibold text-[#102418]">
                  Laís Leal
                </span>
                <span className="block font-mono text-[11px] text-[#2f4d3b]">
                  Nutricionista · {CRN_LABEL}
                </span>
              </div>
            </div>

            <h1 className="hero-stagger font-display text-4xl font-semibold leading-[1.08] tracking-tight text-[#102418] sm:text-5xl lg:text-[3.45rem]">
              Transforme sua relação com a comida{" "}
              <span className="italic font-normal text-[#1f7953]">
                sem dietas restritivas, culpa ou sofrimento
              </span>
            </h1>

            <p className="hero-stagger max-w-lg text-base leading-relaxed text-[#2f4d3b] sm:text-[1.05rem]">
              Com uma <strong className="font-semibold text-[#102418]">orientação leve e personalizada</strong>,
              você aprende a se alimentar com consciência, prazer e equilíbrio — seja para emagrecimento,
              performance esportiva, gestação ou rotina diária.
            </p>

            <div className="hero-stagger hidden md:block pt-1">
              <motion.a
                href={ctaUrl}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02, y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 400, damping: 24 }}
                className="inline-flex items-center gap-4 rounded-full bg-[#102418] pl-7 pr-2.5 py-2.5 text-sm font-semibold text-white shadow-botanical transition-colors hover:bg-[#1f7953]"
              >
                <span>Quero agendar minha consulta</span>
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#cde4d4] text-[#102418]">
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </motion.a>
            </div>
          </div>

          {/* Coluna Direita: Foto recortada (sem card, sem fundo) + Card do Instagram */}
          <div className="relative lg:col-span-6 flex flex-col items-center lg:flex-row lg:justify-end">
            {/* Marca d'água tipográfica elegante "Laís Leal": abaixo do texto no mobile e atrás da foto no desktop */}
            <div
              aria-hidden="true"
              className="hero-watermark pointer-events-none select-none w-full flex justify-center pb-2 lg:pb-0 lg:absolute lg:inset-y-0 lg:right-[-4%] lg:w-[115%] lg:items-center lg:justify-end lg:z-0"
            >
              <span className="font-display italic font-normal text-[3.5rem] sm:text-[5.5rem] lg:text-[12.5rem] xl:text-[14rem] leading-[0.86] tracking-tight text-[#cde4d4]/80 whitespace-nowrap">
                Laís Leal
              </span>
            </div>

            <div className="hero-portrait relative z-10 w-full max-w-[440px] sm:max-w-[490px] aspect-[669/903]">
              <Image
                src="/images/lais-leal-nobg.png"
                alt="Dra. Laís Leal Nutricionista"
                fill
                priority
                sizes="(max-width: 1024px) 92vw, 490px"
                className="object-contain object-bottom drop-shadow-[0_18px_28px_rgba(16,36,24,0.12)]"
              />

              {/* Card do Instagram sobre a foto */}
              <motion.a
                href="https://www.instagram.com/nutrilaisleal/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.03, y: -2 }}
                className="absolute bottom-8 left-0 sm:-left-6 z-20 flex items-center gap-3 rounded-xl border border-[#a9d0b7] bg-[#cde4d4]/95 backdrop-blur-md px-3.5 py-2.5 shadow-botanical transition-colors hover:bg-[#e3f0e7]"
              >
                <div className="relative h-9 w-9 shrink-0 overflow-hidden rounded-full border border-white">
                  <Image
                    src="/images/lais-leal.jpg"
                    alt="Avatar @nutrilaisleal"
                    fill
                    sizes="36px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="leading-tight">
                  <span className="flex items-center gap-1 text-xs font-bold text-[#102418]">
                    Laís Leal
                    <BadgeCheck className="h-3.5 w-3.5 text-[#1f7953]" aria-hidden="true" />
                  </span>
                  <span className="block font-mono text-[11px] text-[#2f4d3b]">
                    {INSTAGRAM_HANDLE}
                  </span>
                </div>
              </motion.a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

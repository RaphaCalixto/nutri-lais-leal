"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const MOSAIC_FRUIT_TILES = [
  { src: "/images/foods/avocado.png", alt: "Abacate fresco", bg: "bg-[#e3f0e7]" },
  { src: "/images/services/service-emagrecimento.jpg", alt: "Prato equilibrado", bg: "bg-[#eff6f1]" },
  { src: "/images/foods/kiwi.png", alt: "Kiwi verde", bg: "bg-[#fafbf8]" },
  { src: "/images/foods/strawberry.png", alt: "Morango e mirtilo", bg: "bg-[#e3f0e7]" },
  { src: "/images/method/method-02-plano.jpg", alt: "Ingredientes naturais", bg: "bg-[#eff6f1]" },
  { src: "/images/foods/green-apple.png", alt: "Maçã verde", bg: "bg-[#fafbf8]" },
  { src: "/images/foods/orange-berries.png", alt: "Laranja e mirtilos", bg: "bg-[#e3f0e7]" },
  { src: "/images/services/service-clinica.jpg", alt: "Tigela funcional", bg: "bg-[#eff6f1]" },
  { src: "/images/foods/grapes.png", alt: "Uvas verdes", bg: "bg-[#fafbf8]" },
  { src: "/images/foods/fig.png", alt: "Figo fresco", bg: "bg-[#e3f0e7]" },
  { src: "/images/foods/pear.png", alt: "Pera fresca", bg: "bg-[#eff6f1]" },
  { src: "/images/foods/lime.png", alt: "Limões frescos", bg: "bg-[#fafbf8]" },
  { src: "/images/foods/mango.png", alt: "Manga madura", bg: "bg-[#e3f0e7]" },
  { src: "/images/foods/kiwi-slices.png", alt: "Fatias de kiwi", bg: "bg-[#eff6f1]" },
];

const TOP_LINE = [
  "EMAGRECIMENTO SUSTENTÁVEL",
  "NUTRIÇÃO ESPORTIVA",
  "GESTANTES & PÓS-PARTO",
  "ROTINA REAL",
  "SAÚDE INTESTINAL",
];

const BOTTOM_LINE = [
  "ATLETAS & PERFORMANCE",
  "REEDUCAÇÃO ALIMENTAR",
  "EXAMES & METABOLISMO",
  "ONLINE & PRESENCIAL",
  "NUTRIÇÃO MATERNO-INFANTIL",
];

export function MarqueeStrip() {
  const stripRef = useRef<HTMLDivElement>(null);
  const topTrackRef = useRef<HTMLDivElement>(null);
  const bottomTrackRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(topTrackRef.current, {
          xPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
        gsap.to(bottomTrackRef.current, {
          xPercent: 6,
          ease: "none",
          scrollTrigger: {
            trigger: stripRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });
      });
      return () => mm.revert();
    },
    { scope: stripRef }
  );

  const repeatedTop = [...TOP_LINE, ...TOP_LINE];
  const repeatedBottom = [...BOTTOM_LINE, ...BOTTOM_LINE];

  return (
    <section
      ref={stripRef}
      aria-label="Mural de especialidades nutricionais"
      className="relative overflow-hidden border-y border-[#cde4d4] bg-[#fafbf8] py-8 sm:py-12"
    >
      {/* Mosaico compilado de frutas e alimentos reais por trás da tipografia */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 grid grid-cols-5 sm:grid-cols-7 lg:grid-cols-14 gap-1.5 opacity-35"
      >
        {MOSAIC_FRUIT_TILES.map((tile, idx) => (
          <div
            key={`${tile.src}-${idx}`}
            className={`relative h-full min-h-[120px] overflow-hidden ${tile.bg}`}
          >
            <Image
              src={tile.src}
              alt={tile.alt}
              fill
              sizes="120px"
              className="object-cover scale-105"
            />
          </div>
        ))}
      </div>

      {/* Véu translúcido claro para garantir legibilidade nítida do texto */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[#fafbf8]/72 backdrop-blur-[0.5px]"
      />

      {/* Duas faixas de tipografia em direções opostas (estilo projeto de Arte) */}
      <div className="relative z-10 space-y-1.5 sm:space-y-2 select-none">
        <div ref={topTrackRef} className="flex w-max">
          <div className="animate-marquee-left flex items-center gap-6 whitespace-nowrap pr-6">
            {repeatedTop.map((item, idx) => (
              <div key={`top-${item}-${idx}`} className="flex items-center gap-6">
                <span className="font-display text-2xl font-bold uppercase tracking-tight text-[#102418] sm:text-4xl">
                  {item}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#1f7953]" />
              </div>
            ))}
          </div>
        </div>

        <div ref={bottomTrackRef} className="flex w-max">
          <div className="animate-marquee-right flex items-center gap-6 whitespace-nowrap pr-6">
            {repeatedBottom.map((item, idx) => (
              <div key={`bot-${item}-${idx}`} className="flex items-center gap-6">
                <span className="marquee-outline font-display text-2xl font-bold uppercase tracking-tight sm:text-4xl">
                  {item}
                </span>
                <span className="h-2.5 w-2.5 rounded-full bg-[#1f7953]/70" />
              </div>
            ))}
          </div>
        </div>

        <p className="pt-2 text-center font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#1f7953] font-semibold">
          Mural Vivo · Nutrição Baseada em Evidência · Dra. Lais Leal
        </p>
      </div>
    </section>
  );
}

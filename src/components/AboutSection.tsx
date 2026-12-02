"use client";

import { useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Award, BookOpen, HeartHandshake } from "lucide-react";
import { CRN_LABEL, INSTAGRAM_HANDLE } from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

export function AboutSection() {
  const aboutRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.to(".about-photo-frame", {
          y: -40,
          ease: "none",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: 0.7,
          },
        });

        gsap.from(".about-reveal", {
          y: 28,
          opacity: 0,
          duration: 0.8,
          stagger: 0.12,
          ease: "power3.out",
          scrollTrigger: {
            trigger: aboutRef.current,
            start: "top 78%",
            once: true,
          },
        });
      });

      return () => mm.revert();
    },
    { scope: aboutRef }
  );

  return (
    <section
      id="sobre"
      ref={aboutRef}
      className="relative bg-[#eff6f1] py-20 sm:py-28 border-t border-[#cde4d4] overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <div className="about-photo-frame relative mx-auto max-w-md">
              <div
                aria-hidden="true"
                className="absolute -inset-3 rounded-[36px_110px_36px_36px] bg-[#cde4d4]/70"
              />
              <div className="relative aspect-[4/4.8] overflow-hidden rounded-[32px_100px_32px_32px] border-2 border-white bg-white shadow-botanical">
                <Image
                  src="/images/lais-leal.jpg"
                  alt="Dra. Laís Leal Nutricionista — Atendimento clínico, esportivo e materno-infantil"
                  fill
                  sizes="(max-width: 1024px) 90vw, 38vw"
                  className="object-cover object-top"
                />
              </div>

              <div className="absolute -bottom-4 right-4 rounded-2xl border border-[#cde4d4] bg-white px-5 py-3 shadow-botanical">
                <span className="inline-block rounded-full bg-[#1f7953] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-widest text-white font-semibold">
                  {CRN_LABEL}
                </span>
                <span className="mt-1 block font-display text-base font-semibold text-[#102418]">
                  Dra. Lais Leal
                </span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <span className="about-reveal inline-block rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Sobre a Nutricionista
            </span>
            <h2 className="about-reveal font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl lg:text-[2.65rem] leading-[1.14]">
              Ciência clínica com escuta humana para resultados que cabem na sua vida.
            </h2>
            <p className="about-reveal text-base leading-relaxed text-[#2f4d3b]">
              Acredito que nutrição de verdade respeita sua cultura alimentar, seus
              horários e a fase em que você está — seja cruzando a linha de chegada de
              uma prova, gerando uma nova vida, buscando emagrecimento consciente ou
              organizando a rotina da casa.
            </p>
            <p className="about-reveal text-base leading-relaxed text-[#2f4d3b]">
              Meu trabalho une avaliação bioquímica rigorosa, condutas atualizadas em
              nutrição clínica e esportiva e educação alimentar prática para que você
              tenha clareza sobre o que coloca no prato todos os dias.
            </p>

            <div className="about-reveal grid gap-4 pt-2 sm:grid-cols-3">
              <div className="rounded-2xl border border-[#cde4d4] bg-white p-4">
                <BookOpen className="h-5 w-5 text-[#1f7953]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#102418]">
                  Base Científica
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#2f4d3b]">
                  Condutas alinhadas às diretrizes atuais de nutrição clínica e esportiva.
                </p>
              </div>
              <div className="rounded-2xl border border-[#cde4d4] bg-white p-4">
                <HeartHandshake className="h-5 w-5 text-[#1f7953]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#102418]">
                  Zero Terrorismo
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#2f4d3b]">
                  Plano flexível que contempla eventos sociais e preferências reais.
                </p>
              </div>
              <div className="rounded-2xl border border-[#cde4d4] bg-white p-4">
                <Award className="h-5 w-5 text-[#1f7953]" aria-hidden="true" />
                <h3 className="mt-2.5 text-sm font-semibold text-[#102418]">
                  Acompanhamento Próximo
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#2f4d3b]">
                  Suporte contínuo entre consultas e ajustes rápidos pelo aplicativo ({INSTAGRAM_HANDLE}).
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

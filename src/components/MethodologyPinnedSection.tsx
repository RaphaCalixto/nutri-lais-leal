"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { METHODOLOGY_STEPS } from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const METHOD_FLOATING_FRUITS = [
  {
    src: "/images/foods/avocado.png",
    alt: "Abacate fresco",
    posClass: "top-6 left-[2%] sm:left-[4%] w-16 sm:w-20",
    bobClass: "animate-bob-a -rotate-12",
    delay: "0s",
  },
  {
    src: "/images/foods/kiwi-slices.png",
    alt: "Fatias de kiwi",
    posClass: "top-10 left-[14%] hidden lg:block w-16",
    bobClass: "animate-bob-b rotate-6",
    delay: "0.6s",
  },
  {
    src: "/images/foods/strawberry.png",
    alt: "Morango fresco",
    posClass: "top-5 left-[46%] hidden md:block w-14 sm:w-16",
    bobClass: "animate-bob-c -rotate-6",
    delay: "1.1s",
  },
  {
    src: "/images/foods/green-apple.png",
    alt: "Maçã verde",
    posClass: "top-6 right-[12%] hidden lg:block w-16",
    bobClass: "animate-bob-a rotate-12",
    delay: "0.4s",
  },
  {
    src: "/images/foods/grapes.png",
    alt: "Uvas verdes",
    posClass: "top-5 right-[2%] sm:right-[4%] w-16 sm:w-20",
    bobClass: "animate-bob-b -rotate-12",
    delay: "0.9s",
  },
  {
    src: "/images/foods/blueberry.png",
    alt: "Mirtilo",
    posClass: "top-28 right-[4%] hidden xl:block w-11",
    bobClass: "animate-bob-c rotate-6",
    delay: "1.5s",
  },
];

export function MethodologyPinnedSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          const viewport = viewportRef.current;
          if (!track || !viewport) return;

          const getDistance = () => {
            const overflow = track.scrollWidth - viewport.clientWidth + 64;
            return Math.max(overflow, Math.round(viewport.clientWidth * 0.45));
          };

          gsap.to(track, {
            x: () => -getDistance(),
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 8%",
              end: () => `+=${Math.max(1400, getDistance() * 1.25)}`,
              pin: true,
              pinSpacing: true,
              scrub: 0.75,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                setProgress(self.progress);
              },
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("load", onResize);
    window.addEventListener("resize", onResize);
    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 250);
    return () => {
      window.removeEventListener("load", onResize);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(timer);
    };
  }, []);

  const scrollMobileBy = (dir: -1 | 1) => {
    if (!viewportRef.current) return;
    viewportRef.current.scrollBy({
      left: dir * 340,
      behavior: "smooth",
    });
  };

  const activeStepNumber = Math.min(
    METHODOLOGY_STEPS.length,
    Math.max(1, Math.floor(progress * METHODOLOGY_STEPS.length) + 1)
  );

  return (
    <section
      id="metodo"
      ref={sectionRef}
      className="relative bg-[#eff6f1] py-16 sm:py-20 border-t border-[#cde4d4] overflow-hidden botanical-grid"
    >
      {/* Frutas reais flutuando no fundo do cabeçalho e margens */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden select-none z-[1]"
      >
        {METHOD_FLOATING_FRUITS.map((fruit, idx) => (
          <div key={`${fruit.src}-${idx}`} className={`absolute aspect-square ${fruit.posClass}`}>
            <div className={`relative h-full w-full ${fruit.bobClass}`} style={{ animationDelay: fruit.delay }}>
              <Image
                src={fruit.src}
                alt={fruit.alt}
                fill
                sizes="80px"
                className="object-contain opacity-90 drop-shadow-[0_12px_16px_rgba(16,36,24,0.14)]"
              />
            </div>
          </div>
        ))}
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <span className="inline-block rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Método Lais Leal
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl lg:text-[2.8rem] leading-[1.08]">
              Quatro etapas de cuidado contínuo
            </h2>
          </div>

          <div className="flex flex-col gap-3 lg:items-end">
            <p className="max-w-md text-sm leading-relaxed text-[#2f4d3b] bg-[#eff6f1]/80 rounded-xl backdrop-blur-[2px]">
              Da leitura detalhada dos exames até a autonomia à mesa, cada etapa
              acompanha o seu tempo e a sua rotina.
            </p>
            <div className="flex items-center gap-3">
              <div className="hidden lg:flex items-center gap-2 font-mono text-xs text-[#102418]">
                <span>0{activeStepNumber} / 0{METHODOLOGY_STEPS.length}</span>
                <div className="h-1.5 w-36 overflow-hidden rounded-full bg-[#cde4d4]">
                  <div
                    className="h-full rounded-full bg-[#1f7953] transition-all duration-150"
                    style={{ width: `${Math.max(16, Math.round(progress * 100))}%` }}
                  />
                </div>
              </div>

              <div className="flex lg:hidden items-center gap-2">
                <button
                  type="button"
                  onClick={() => scrollMobileBy(-1)}
                  aria-label="Etapa anterior"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-[#a9d0b7] bg-white text-[#102418] hover:bg-[#e3f0e7]"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollMobileBy(1)}
                  aria-label="Próxima etapa"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-[#1f7953] text-white hover:bg-[#175e40]"
                >
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Trilho Horizontal de Cards (alternando Branco e #1F7953) */}
      <div
        ref={viewportRef}
        className="relative z-10 mt-10 overflow-x-auto lg:overflow-hidden snap-x snap-mandatory no-scrollbar px-5 sm:px-8 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]"
      >
        <div
          ref={trackRef}
          className="flex w-max items-stretch gap-6 sm:gap-8 pr-10 lg:pr-32"
        >
          {METHODOLOGY_STEPS.map((step) => {
            const isGreen = step.theme === "dark";
            return (
              <article
                key={step.step}
                className={`snap-start shrink-0 w-[85vw] sm:w-[460px] lg:w-[42vw] xl:w-[39vw] max-w-[720px] rounded-[28px] border p-6 sm:p-7 shadow-botanical flex flex-col justify-between transition-colors ${
                  isGreen
                    ? "bg-[#1f7953] border-[#175e40] text-white"
                    : "bg-white border-[#cde4d4] text-[#102418]"
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span
                      className={`font-mono text-[11px] font-semibold uppercase tracking-[0.14em] ${
                        isGreen ? "text-[#e3f0e7]" : "text-[#1f7953]"
                      }`}
                    >
                      {step.label}
                    </span>
                    <span
                      className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider ${
                        isGreen
                          ? "bg-white text-[#102418]"
                          : "bg-[#e3f0e7] text-[#102418] border border-[#cde4d4]"
                      }`}
                    >
                      {step.badge}
                    </span>
                  </div>

                  <div
                    className={`relative mt-4 h-52 sm:h-56 w-full overflow-hidden rounded-2xl border ${
                      isGreen ? "border-white/25" : "border-[#cde4d4]"
                    }`}
                  >
                    <Image
                      src={step.image}
                      alt={step.imageAlt}
                      fill
                      sizes="(max-width: 1024px) 85vw, 42vw"
                      className="object-cover"
                    />
                  </div>

                  <h3 className="mt-5 font-display text-2xl font-semibold leading-snug">
                    {step.title}
                  </h3>
                  <p
                    className={`mt-2.5 text-sm leading-relaxed ${
                      isGreen ? "text-[#eff6f1]" : "text-[#2f4d3b]"
                    }`}
                  >
                    {step.description}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t flex items-center justify-between text-xs font-mono ${
                    isGreen
                      ? "border-white/20 text-[#e3f0e7]"
                      : "border-[#cde4d4] text-[#4c7c5e]"
                  }`}
                >
                  <span>{step.deliverable}</span>
                  <span
                    className={`font-bold ${
                      isGreen ? "text-white" : "text-[#1f7953]"
                    }`}
                  >
                    {step.metricLabel}
                  </span>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

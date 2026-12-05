"use client";

import { Leaf, Sparkles, Utensils, HeartPulse } from "lucide-react";

const MARQUEE_PHRASES = [
  {
    text: "Resultados que respeitam o seu ritmo",
    Icon: Leaf,
  },
  {
    text: "Planos alimentares que cabem na sua rotina",
    Icon: Sparkles,
  },
  {
    text: "Mais energia e bem-estar no dia a dia",
    Icon: HeartPulse,
  },
  {
    text: "Alimentação leve sem culpa e sem restrições",
    Icon: Utensils,
  },
];

export function MarqueeStrip() {
  const repeated = [...MARQUEE_PHRASES, ...MARQUEE_PHRASES, ...MARQUEE_PHRASES];

  return (
    <section
      aria-label="Benefícios do acompanhamento nutricional"
      className="relative overflow-hidden border-y border-[#a9d0b7] bg-[#cde4d4] py-3.5 sm:py-4"
    >
      <div className="flex w-max">
        <div className="animate-marquee-left flex items-center gap-8 whitespace-nowrap pr-8">
          {repeated.map(({ text, Icon }, idx) => (
            <div key={`${text}-${idx}`} className="flex items-center gap-8">
              <div className="flex items-center gap-2.5 text-[#102418]">
                <Icon className="h-4 w-4 shrink-0 text-[#1f7953]" aria-hidden="true" />
                <span className="font-sans text-sm font-medium tracking-tight sm:text-[15px]">
                  {text}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

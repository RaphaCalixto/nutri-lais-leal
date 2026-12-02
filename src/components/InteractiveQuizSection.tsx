"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, Compass, CheckCircle2 } from "lucide-react";
import { QUIZ_OPTIONS, buildWhatsAppLink } from "@/lib/nutrition-data";

export function InteractiveQuizSection() {
  const [selectedId, setSelectedId] = useState(QUIZ_OPTIONS[0].id);
  const activeOption =
    QUIZ_OPTIONS.find((item) => item.id === selectedId) ?? QUIZ_OPTIONS[0];

  const personalizedLink = buildWhatsAppLink(
    `Olá Lais! Fiz a triagem rápida no seu site. Meu foco atual é: ${activeOption.label} (${activeOption.title}). Gostaria de saber como funciona o agendamento!`
  );

  return (
    <section
      id="triagem"
      className="relative overflow-hidden bg-[#e3f0e7] py-20 sm:py-24 border-y border-[#cde4d4]"
    >
      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="rounded-[40px_16px_40px_16px] border border-[#a9d0b7] bg-[#fafbf8] p-7 sm:p-12 shadow-botanical">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6 space-y-4">
              <span className="inline-flex items-center gap-2 rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.14em] text-white">
                <Compass className="h-3.5 w-3.5" aria-hidden="true" />
                Triagem Interativa
              </span>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl">
                Qual é o seu objetivo principal hoje?
              </h2>
              <p className="text-sm leading-relaxed text-[#2f4d3b] sm:text-base">
                Selecione o seu momento atual para visualizar a abordagem recomendada e
                iniciar seu atendimento já com o contexto certo no WhatsApp.
              </p>

              <div
                className="grid grid-cols-1 gap-2.5 pt-2 sm:grid-cols-2"
                role="radiogroup"
                aria-label="Selecione seu objetivo nutricional"
              >
                {QUIZ_OPTIONS.map((option) => {
                  const isActive = option.id === selectedId;
                  return (
                    <button
                      key={option.id}
                      type="button"
                      role="radio"
                      aria-checked={isActive}
                      onClick={() => setSelectedId(option.id)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-sm font-semibold transition-all ${
                        isActive
                          ? "border-[#1f7953] bg-[#e6f3ec] text-[#102418] shadow-sm"
                          : "border-[#cde4d4] bg-white text-[#2f4d3b] hover:border-[#4c7c5e] hover:bg-[#eff6f1]"
                      }`}
                    >
                      <span>{option.label}</span>
                      <span
                        className={`h-3.5 w-3.5 rounded-full border ${
                          isActive
                            ? "border-[#1f7953] bg-[#1f7953]"
                            : "border-[#a9d0b7] bg-transparent"
                        }`}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-[28px] border border-[#cde4d4] bg-[#eff6f1] p-6 sm:p-7 flex flex-col justify-between">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeOption.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -8 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-4"
                  >
                    <div className="relative h-44 sm:h-52 w-full overflow-hidden rounded-2xl border border-[#cde4d4] bg-white">
                      <Image
                        src={activeOption.image}
                        alt={activeOption.imageAlt}
                        fill
                        sizes="(max-width: 1024px) 90vw, 45vw"
                        className="object-cover object-[center_28%]"
                      />
                      <span className="absolute top-3 left-3 rounded-full bg-white/95 border border-[#cde4d4] px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider text-[#1f7953]">
                        Direcionamento sugerido
                      </span>
                    </div>

                    <h3 className="font-display text-2xl font-semibold text-[#102418]">
                      {activeOption.title}
                    </h3>
                    <p className="text-sm leading-relaxed text-[#2f4d3b]">
                      <strong className="text-[#102418]">Foco clínico:</strong>{" "}
                      {activeOption.focus}
                    </p>
                    <div className="flex items-start gap-2.5 rounded-2xl bg-white/95 border border-[#cde4d4] p-4 text-xs leading-relaxed text-[#102418]">
                      <CheckCircle2
                        className="h-4 w-4 shrink-0 text-[#1f7953] mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{activeOption.nextStep}</span>
                    </div>
                  </motion.div>
                </AnimatePresence>

                <div className="mt-5 pt-4 border-t border-[#cde4d4]">
                  <motion.a
                    href={personalizedLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    whileHover={{ scale: 1.02, y: -1 }}
                    whileTap={{ scale: 0.98 }}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#1f7953] px-6 py-3.5 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-[#175e40]"
                  >
                    Agendar com foco em {activeOption.label}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </motion.a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

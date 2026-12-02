"use client";

import { useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import { ArrowUpRight, Quote, Star } from "lucide-react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

function GoogleBadgeIcon() {
  return (
    <svg className="h-5 w-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="#4285F4"
        d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
      />
      <path
        fill="#34A853"
        d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24z"
      />
      <path
        fill="#FBBC05"
        d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14z"
      />
      <path
        fill="#EA4335"
        d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96z"
      />
    </svg>
  );
}

export function GoogleReviewsSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".review-card-item", { y: 30, opacity: 0 });

        ScrollTrigger.batch(".review-card-item", {
          interval: 0.12,
          batchMax: 3,
          start: "top 86%",
          once: true,
          onEnter: (batch) => {
            gsap.to(batch, {
              y: 0,
              opacity: 1,
              duration: 0.75,
              stagger: 0.12,
              ease: "power3.out",
              overwrite: true,
            });
          },
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      id="avaliacoes"
      ref={sectionRef}
      className="relative bg-[#fafbf8] py-20 sm:py-28 border-t border-[#cde4d4]"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        {/* Cabeçalho + Card Resumo Oficial do Google */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Avaliações Reais no Google
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
              O que os pacientes dizem sobre o acompanhamento.
            </h2>
          </div>

          {/* Selo consolidado 5,0 / 140 avaliações */}
          <div className="flex flex-wrap items-center justify-between gap-5 rounded-[28px] border border-[#a9d0b7] bg-[#e3f0e7] px-6 py-4 shadow-botanical">
            <div className="flex items-center gap-4">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white border border-[#cde4d4] shadow-sm">
                <GoogleBadgeIcon />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-display text-2xl font-bold text-[#102418]">
                    {GOOGLE_RATING}
                  </span>
                  <div className="flex items-center gap-0.5" aria-label="Nota 5 de 5 estrelas">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star
                        key={idx}
                        className="h-4 w-4 fill-[#1f7953] text-[#1f7953]"
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
                <span className="block font-mono text-xs text-[#2f4d3b]">
                  Baseado em {GOOGLE_REVIEW_COUNT} avaliações no Google
                </span>
              </div>
            </div>

            <motion.a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.03, y: -1 }}
              whileTap={{ scale: 0.97 }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#1f7953] px-5 py-2.5 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#175e40]"
            >
              Ver todas as {GOOGLE_REVIEW_COUNT}
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </motion.a>
          </div>
        </div>

        {/* Grade com avaliações reais de pacientes */}
        <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-3">
          {GOOGLE_REVIEWS.map((review, index) => {
            const isCenter = index === 1;
            return (
              <motion.article
                key={review.author}
                whileHover={{ y: -5 }}
                transition={{ type: "spring", stiffness: 320, damping: 24 }}
                className={`review-card-item relative flex flex-col justify-between gap-6 p-7 sm:p-8 shadow-botanical border ${
                  isCenter
                    ? "rounded-[48px_16px_48px_16px] bg-[#e3f0e7] border-[#a9d0b7]"
                    : "rounded-[28px] bg-white border-[#cde4d4]"
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1" aria-label="5 estrelas">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-[#1f7953] text-[#1f7953]"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <Quote
                      className="h-6 w-6 text-[#a9d0b7]"
                      aria-hidden="true"
                    />
                  </div>

                  <p className="text-sm leading-relaxed text-[#102418] sm:text-base">
                    &ldquo;{review.text}&rdquo;
                  </p>
                </div>

                <div className="flex items-center justify-between gap-3 border-t border-[#cde4d4] pt-4">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#1f7953] font-display text-base font-semibold text-white">
                      {review.initial}
                    </span>
                    <div>
                      <span className="block text-sm font-semibold text-[#102418]">
                        {review.author}
                      </span>
                      <span className="block font-mono text-[11px] text-[#2f4d3b]">
                        {review.timeAgo}
                      </span>
                    </div>
                  </div>

                  <a
                    href={GOOGLE_REVIEWS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full border border-[#cde4d4] bg-[#fafbf8] px-3 py-1 font-mono text-[10px] font-medium text-[#2f4d3b] hover:border-[#1f7953] transition-colors"
                  >
                    <GoogleBadgeIcon />
                    Google
                  </a>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

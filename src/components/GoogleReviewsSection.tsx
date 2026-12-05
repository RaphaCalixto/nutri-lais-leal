"use client";

import Image from "next/image";
import { ArrowUpRight, Star } from "lucide-react";
import {
  GOOGLE_RATING,
  GOOGLE_REVIEWS,
  GOOGLE_REVIEW_COUNT,
  GOOGLE_REVIEWS_URL,
} from "@/lib/nutrition-data";

function GoogleBadgeIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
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
  const loopReviews = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

  return (
    <section
      id="avaliacoes"
      className="relative bg-[#fafbf8] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-8">
        {/* Card verde grande de fundo (igual ao vídeo de referência, na nossa paleta) */}
        <div
          className="relative overflow-hidden rounded-[36px] py-14 sm:py-20 shadow-botanical"
          style={{
            background:
              "radial-gradient(circle at 50% 0%, rgba(31, 121, 83, 0.42), transparent 55%), linear-gradient(180deg, #164832 0%, #102d20 100%)",
          }}
        >
          {/* Cabeçalho centralizado conforme o vídeo */}
          <div className="relative z-10 mx-auto max-w-3xl px-6 text-center">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#a9d0b7]/30 bg-white/10 px-4 py-1.5 text-xs font-medium text-[#e3f0e7] backdrop-blur-sm">
              <GoogleBadgeIcon />
              <span className="font-mono">
                {GOOGLE_RATING} ★ · {GOOGLE_REVIEW_COUNT} avaliações reais no Google
              </span>
            </div>

            <h2 className="mt-5 font-display text-3xl font-medium tracking-tight text-white sm:text-5xl leading-[1.12]">
              O que os meus pacientes
              <br />
              dizem sobre{" "}
              <span className="italic font-normal text-[#a9d0b7]">
                meu atendimento?
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#cde4d4] sm:text-base">
              Histórias reais publicadas no Google por quem transformou a alimentação
              com leveza e acompanhamento próximo.
            </p>
          </div>

          {/* Trilho contínuo de cards brancos com fotos reais */}
          <div className="relative mt-12">
            {/* Gradientes laterais sutis integrando ao card verde */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 sm:w-20 bg-gradient-to-r from-[#133b29] to-transparent"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 sm:w-20 bg-gradient-to-l from-[#133b29] to-transparent"
            />

            <div className="overflow-x-auto sm:overflow-hidden no-scrollbar">
              <div className="animate-marquee-reviews flex w-max items-stretch gap-5 px-6 sm:px-10">
                {loopReviews.map((review, index) => (
                  <article
                    key={`${review.author}-${index}`}
                    className="flex w-[290px] sm:w-[340px] shrink-0 flex-col justify-between gap-5 rounded-[22px] bg-white p-6 text-[#102418] shadow-lg"
                  >
                    <div className="space-y-4">
                      {/* 5 estrelas */}
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-1" aria-label="5 estrelas">
                          {Array.from({ length: review.rating }).map((_, idx) => (
                            <Star
                              key={idx}
                              className="h-4 w-4 fill-[#1f7953] text-[#1f7953]"
                              aria-hidden="true"
                            />
                          ))}
                        </div>
                        <GoogleBadgeIcon />
                      </div>

                      <p className="text-sm leading-relaxed text-[#2f4d3b]">
                        &ldquo;{review.text}&rdquo;
                      </p>
                    </div>

                    {/* Foto real do avaliador + nome + tempo */}
                    <div className="flex items-center gap-3 pt-3 border-t border-[#e3f0e7]">
                      <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full border border-[#cde4d4] bg-[#eff6f1]">
                        <Image
                          src={review.avatar}
                          alt={`Foto de ${review.author}`}
                          fill
                          sizes="40px"
                          className="object-cover"
                        />
                      </div>
                      <div className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-[#102418]">
                          {review.author}
                        </span>
                        <span className="block font-mono text-[11px] text-[#4c7c5e]">
                          {review.timeAgo}
                        </span>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </div>

          {/* Link para ver todas as 140 avaliações no Google */}
          <div className="relative z-10 mt-10 text-center">
            <a
              href={GOOGLE_REVIEWS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-[#e3f0e7] px-6 py-3 text-xs font-semibold text-[#102418] shadow-sm transition-colors hover:bg-white"
            >
              Ver todas as {GOOGLE_REVIEW_COUNT} avaliações no Google
              <ArrowUpRight className="h-4 w-4 text-[#1f7953]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

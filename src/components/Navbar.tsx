"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useSpring } from "framer-motion";
import { CalendarCheck, Menu, X } from "lucide-react";
import { buildWhatsAppLink, CRN_LABEL } from "@/lib/nutrition-data";

const NAV_LINKS = [
  { href: "#metodo", label: "Metodologia" },
  { href: "#servicos", label: "Especialidades" },
  { href: "#triagem", label: "Qual é o seu momento?" },
  { href: "#sobre", label: "Lais Leal" },
  { href: "#avaliacoes", label: "Avaliações" },
  { href: "#faq", label: "Dúvidas" },
];

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const ctaUrl = buildWhatsAppLink(
    "Olá Lais! Vim pelo site e gostaria de agendar minha consulta nutricional."
  );

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled
          ? "bg-[#fafbf8]/90 backdrop-blur-md border-b border-[#cde4d4]/80 py-3 shadow-sm"
          : "bg-transparent py-5"
      }`}
    >
      {/* Barra de progresso de leitura no scroll */}
      <motion.div
        aria-hidden="true"
        className="absolute bottom-0 left-0 right-0 h-[3px] origin-left bg-[#1f7953]"
        style={{ scaleX: smoothProgress }}
      />

      <div className="mx-auto flex max-w-7xl items-center justify-between px-5 sm:px-8">
        <a
          href="#topo"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Início — Lais Leal Nutricionista"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#e3f0e7] border border-[#a9d0b7] text-[#102418] font-display text-lg font-semibold transition-transform duration-300 group-hover:rotate-3">
            LL
          </span>
          <div className="leading-tight">
            <span className="block font-display text-lg font-semibold tracking-tight text-[#102418]">
              Lais Leal
            </span>
            <span className="block font-mono text-[10px] uppercase tracking-[0.18em] text-[#2f4d3b]">
              Nutricionista · {CRN_LABEL}
            </span>
          </div>
        </a>

        <nav className="hidden lg:flex items-center gap-7" aria-label="Navegação principal">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#2f4d3b] transition-colors hover:text-[#102418] relative after:absolute after:-bottom-1 after:left-0 after:h-[2px] after:w-0 after:bg-[#1f7953] after:transition-all hover:after:w-full"
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-3">
          <motion.a
            href={ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.02, y: -1 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: "spring", stiffness: 420, damping: 24 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#1f7953] px-5 py-2.5 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-[#175e40]"
          >
            <CalendarCheck className="h-4 w-4" aria-hidden="true" />
            Agendar Consulta
          </motion.a>
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#cde4d4] bg-white text-[#102418] lg:hidden"
          aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-[#cde4d4] bg-[#fafbf8]/95 backdrop-blur-lg px-5 py-5">
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2.5 text-base font-medium text-[#102418] hover:bg-[#e3f0e7]"
              >
                {link.label}
              </a>
            ))}
            <a
              href={ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#1f7953] px-5 py-3 text-sm font-semibold text-white shadow-cta"
            >
              <CalendarCheck className="h-4 w-4" aria-hidden="true" />
              Agendar Consulta pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

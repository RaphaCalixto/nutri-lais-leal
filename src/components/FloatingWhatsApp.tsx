"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { MessageCircle, X } from "lucide-react";
import { buildWhatsAppLink } from "@/lib/nutrition-data";

export function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  const [bubbleOpen, setBubbleOpen] = useState(true);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 320);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const link = buildWhatsAppLink(
    "Olá Lais! Estava navegando no seu site e gostaria de tirar uma dúvida sobre a consulta."
  );

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.94 }}
          className="fixed bottom-5 left-5 z-40 flex items-center gap-3"
        >
          {/* Botão circular de WhatsApp no lado esquerdo com badge "1" */}
          <motion.a
            href={link}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            aria-label="Falar com a Dra. Laís Leal no WhatsApp"
            className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-[#1fd660] text-white shadow-lg transition-colors hover:bg-[#19be53]"
          >
            <MessageCircle className="h-7 w-7 fill-white text-white" aria-hidden="true" />
            <span className="absolute -top-1 -right-1 flex h-5 w-5 items-center justify-center rounded-full border-2 border-white bg-[#ef4444] text-[11px] font-bold leading-none text-white">
              1
            </span>
          </motion.a>

          {/* Balão escuro de boas-vindas ao lado */}
          <AnimatePresence>
            {bubbleOpen && (
              <motion.div
                initial={{ opacity: 0, x: -12, scale: 0.96 }}
                animate={{ opacity: 1, x: 0, scale: 1 }}
                exit={{ opacity: 0, x: -10, scale: 0.95 }}
                transition={{ duration: 0.22 }}
                className="relative flex max-w-[270px] sm:max-w-[300px] items-start gap-2.5 rounded-2xl bg-[#111c1e] px-4 py-3 text-white shadow-xl"
              >
                <span
                  aria-hidden="true"
                  className="mt-1.5 h-2.5 w-2.5 shrink-0 rounded-full bg-[#1f7953]"
                />
                <a
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs sm:text-[13px] font-medium leading-snug text-white/95 hover:text-white pr-3"
                >
                  Olá! Dúvida sobre o acompanhamento? Respondo rápido aqui.
                </a>
                <button
                  type="button"
                  onClick={() => setBubbleOpen(false)}
                  aria-label="Fechar mensagem rápida"
                  className="shrink-0 text-white/55 transition-colors hover:text-white"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

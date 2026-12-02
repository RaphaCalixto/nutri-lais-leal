"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Activity,
  Baby,
  Flame,
  Sparkles,
} from "lucide-react";
import { SERVICES, buildWhatsAppLink, type ServiceItem } from "@/lib/nutrition-data";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const SERVICE_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  emagrecimento: Flame,
  atletas: Activity,
  gestantes: Baby,
};

function ServicePhotoFrame({ service }: { service: ServiceItem }) {
  const frameShapes: Record<ServiceItem["shape"], string> = {
    arch: "rounded-t-[90px] rounded-b-2xl h-52",
    chamfer: "rounded-2xl h-52",
    leaf: "rounded-[36px_12px_36px_12px] h-52",
    banner: "rounded-[24px] h-64 lg:h-full lg:min-h-[320px]",
  };

  return (
    <div
      className={`relative w-full overflow-hidden border border-[#cde4d4] bg-[#eff6f1] ${
        frameShapes[service.shape]
      }`}
    >
      <Image
        src={service.image}
        alt={service.imageAlt}
        fill
        sizes={
          service.shape === "banner"
            ? "(max-width: 1024px) 92vw, 45vw"
            : "(max-width: 1024px) 92vw, 30vw"
        }
        className="object-cover object-[center_28%] transition-transform duration-500 ease-out group-hover:scale-105"
      />
    </div>
  );
}

function BannerServiceCard({ service }: { service: ServiceItem }) {
  const [consultMode, setConsultMode] = useState<"online" | "presencial">("online");
  const ctaHref = buildWhatsAppLink(
    `Olá Lais! Tenho interesse no atendimento ${
      consultMode === "online" ? "Online" : "Presencial"
    } e gostaria de agendar minha consulta.`
  );

  return (
    <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
      <div className="lg:col-span-7 space-y-5">
        <div className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-[11px] font-semibold tracking-wider text-white">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            {service.tag}
          </span>
          <span className="rounded-full border border-[#a9d0b7] bg-white px-3 py-1 font-mono text-[11px] font-medium text-[#2f4d3b]">
            Brasil, Exterior & Consultório
          </span>
        </div>

        <div>
          <h3 className="font-display text-3xl font-semibold leading-tight text-[#102418] sm:text-4xl">
            {service.title}
          </h3>
          <p className="mt-2 text-base font-semibold text-[#1f7953]">
            {service.subtitle}
          </p>
        </div>

        <p className="text-sm leading-relaxed text-[#2f4d3b] sm:text-base max-w-2xl">
          {service.description}
        </p>

        <div className="rounded-2xl border border-[#a9d0b7] bg-white p-4">
          <div className="inline-flex rounded-full bg-[#eff6f1] p-1 border border-[#cde4d4]">
            <button
              type="button"
              onClick={() => setConsultMode("online")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                consultMode === "online"
                  ? "bg-[#1f7953] text-white"
                  : "text-[#2f4d3b] hover:text-[#102418]"
              }`}
            >
              Online (Brasil e Exterior)
            </button>
            <button
              type="button"
              onClick={() => setConsultMode("presencial")}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                consultMode === "presencial"
                  ? "bg-[#1f7953] text-white"
                  : "text-[#2f4d3b] hover:text-[#102418]"
              }`}
            >
              Presencial no Consultório
            </button>
          </div>
          <p className="mt-3 text-xs sm:text-sm text-[#102418]">
            {consultMode === "online"
              ? "Videochamada em alta definição, envio de exames digitais, protocolo guiado de medidas e cardápio interativo no app."
              : "Avaliação física presencial completa, anamnese detalhada, leitura de exames e plano alimentar entregue no aplicativo."}
          </p>
        </div>

        <ul className="grid gap-2.5 sm:grid-cols-3 pt-1">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2 rounded-xl bg-white/85 border border-[#cde4d4] px-3 py-2.5 text-xs leading-snug text-[#102418]"
            >
              <span
                aria-hidden="true"
                className="mt-1 h-2 w-2 shrink-0 rounded-full bg-[#1f7953]"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>

        <div className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4">
          <motion.a
            href={ctaHref}
            target="_blank"
            rel="noopener noreferrer"
            whileHover={{ scale: 1.03, y: -2 }}
            whileTap={{ scale: 0.97 }}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-[#1f7953] px-7 py-3.5 text-sm font-semibold text-white shadow-cta transition-colors hover:bg-[#175e40]"
          >
            Agendar Consulta {consultMode === "online" ? "Online" : "Presencial"}
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </motion.a>
          <span className="text-xs font-medium text-[#2f4d3b]">{service.forWho}</span>
        </div>
      </div>

      <div className="lg:col-span-5 h-full">
        <ServicePhotoFrame service={service} />
      </div>
    </div>
  );
}

function ServiceCardBody({ service }: { service: ServiceItem }) {
  const Icon = SERVICE_ICONS[service.id] ?? Flame;
  const [pregnancyStage, setPregnancyStage] = useState(0);

  const stages = ["1º Trim.", "2º Trim.", "3º Trim.", "Pós-parto"];
  const stageNotes = [
    "Controle de náuseas, hidratação e aporte de folato.",
    "Energia estável, ferro e prevenção de diabetes gestacional.",
    "Conforto digestivo, cálcio e preparo para o parto.",
    "Nutrição para lactação e recuperação materna sem pressa.",
  ];

  const ctaHref = buildWhatsAppLink(
    `Olá Lais! Vim pelo site e tenho interesse em ${service.whatsappTopic}.`
  );

  return (
    <div className="flex h-full flex-col justify-between gap-5">
      <div className="space-y-4">
        <ServicePhotoFrame service={service} />

        <div className="flex items-start justify-between gap-3 pt-1">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#a9d0b7] bg-white/90 px-3 py-1 font-mono text-[11px] font-medium tracking-wider text-[#2f4d3b]">
            {service.tag}
          </span>
          <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-white border border-[#cde4d4] text-[#102418] shadow-sm">
            <Icon className="h-5 w-5 text-[#1f7953]" aria-hidden="true" />
          </span>
        </div>

        <div>
          <h3 className="font-display text-2xl font-semibold leading-snug text-[#102418]">
            {service.title}
          </h3>
          <p className="mt-1 text-sm font-semibold text-[#1f7953]">
            {service.subtitle}
          </p>
          <p className="mt-2.5 text-sm leading-relaxed text-[#2f4d3b]">
            {service.description}
          </p>
        </div>

        {service.id === "emagrecimento" && (
          <div className="rounded-2xl bg-white/90 border border-[#cde4d4] p-3.5">
            <div className="flex items-center justify-between text-[11px] font-mono text-[#2f4d3b]">
              <span>SACIEDADE</span>
              <span>PRESERVAÇÃO MUSCULAR</span>
            </div>
            <div className="mt-2 h-2.5 w-full overflow-hidden rounded-full bg-[#e3f0e7]">
              <motion.div
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: 0.88 }}
                viewport={{ once: true }}
                transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left rounded-full bg-[#1f7953]"
              />
            </div>
          </div>
        )}

        {service.id === "atletas" && (
          <div className="grid grid-cols-3 gap-2 text-center">
            {[
              { label: "Pré-treino", detail: "Energia" },
              { label: "Intra", detail: "Eletrólitos" },
              { label: "Pós-treino", detail: "Recuperação" },
            ].map((phase) => (
              <div
                key={phase.label}
                className="rounded-xl border border-[#cde4d4] bg-[#eff6f1] px-2 py-2"
              >
                <span className="block font-mono text-[10px] uppercase text-[#1f7953]">
                  {phase.label}
                </span>
                <span className="block text-xs font-semibold text-[#102418]">
                  {phase.detail}
                </span>
              </div>
            ))}
          </div>
        )}

        {service.id === "gestantes" && (
          <div className="rounded-2xl bg-white/95 border border-[#cde4d4] p-3.5">
            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Fases da gestação">
              {stages.map((label, index) => (
                <button
                  key={label}
                  type="button"
                  role="tab"
                  aria-selected={pregnancyStage === index}
                  onClick={() => setPregnancyStage(index)}
                  className={`rounded-full px-2.5 py-1 font-mono text-[11px] font-semibold transition-colors ${
                    pregnancyStage === index
                      ? "bg-[#1f7953] text-white"
                      : "bg-[#eff6f1] text-[#2f4d3b] hover:bg-[#e3f0e7]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
            <p className="mt-2.5 text-xs leading-relaxed text-[#102418]">
              {stageNotes[pregnancyStage]}
            </p>
          </div>
        )}

        <ul className="space-y-2">
          {service.highlights.map((highlight) => (
            <li
              key={highlight}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-[#102418]"
            >
              <span
                aria-hidden="true"
                className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-[#1f7953]"
              />
              <span>{highlight}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="pt-4 border-t border-[#cde4d4]/80 flex items-center justify-between gap-3">
        <span className="text-[11px] font-medium text-[#2f4d3b] leading-snug">
          {service.forWho}
        </span>
        <motion.a
          href={ctaHref}
          target="_blank"
          rel="noopener noreferrer"
          whileHover={{ scale: 1.04 }}
          whileTap={{ scale: 0.96 }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#1f7953] px-4 py-2 text-xs font-semibold text-white shadow-sm transition-colors hover:bg-[#175e40]"
        >
          Quero este
          <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
        </motion.a>
      </div>
    </div>
  );
}

export function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.set(".service-card-animate", { y: 36, opacity: 0 });

        ScrollTrigger.batch(".service-card-animate", {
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

  const shapeClasses: Record<ServiceItem["shape"], string> = {
    arch: "rounded-t-[110px] rounded-b-[28px] bg-[#e3f0e7] border border-[#cde4d4] pt-7",
    chamfer: "card-chamfer bg-white border border-[#cde4d4]",
    leaf: "rounded-[56px_14px_56px_14px] bg-[#eff6f1] border border-[#a9d0b7]",
    banner:
      "rounded-[36px] bg-gradient-to-br from-[#e3f0e7] via-[#eff6f1] to-white border-2 border-[#1f7953] md:col-span-2 lg:col-span-3",
  };

  return (
    <section
      id="servicos"
      ref={sectionRef}
      className="relative bg-[#fafbf8] py-20 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="inline-block rounded-full bg-[#1f7953] px-3.5 py-1 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-white">
              Especialidades Clínicas
            </span>
            <h2 className="mt-3 font-display text-3xl font-semibold tracking-tight text-[#102418] sm:text-4xl lg:text-[2.75rem] leading-[1.12]">
              Um acompanhamento nutricional pensado para o seu momento de vida.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[#2f4d3b] sm:text-base">
            Cada corpo e cada rotina pedem uma estratégia diferente. Escolha a frente
            que mais conversa com os seus objetivos atuais.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map((service) => (
            <motion.article
              key={service.id}
              whileHover={{ y: -6 }}
              transition={{ type: "spring", stiffness: 320, damping: 24 }}
              className={`group service-card-animate shadow-botanical p-6 sm:p-8 transition-shadow duration-300 hover:shadow-lg ${
                shapeClasses[service.shape]
              }`}
            >
              {service.shape === "banner" ? (
                <BannerServiceCard service={service} />
              ) : (
                <ServiceCardBody service={service} />
              )}
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

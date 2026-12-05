import { NoiseOverlay } from "@/components/NoiseOverlay";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { MarqueeStrip } from "@/components/MarqueeStrip";
import { ServicesSection } from "@/components/ServicesSection";
import { MethodologyPinnedSection } from "@/components/MethodologyPinnedSection";
import { InteractiveQuizSection } from "@/components/InteractiveQuizSection";
import { AboutSection } from "@/components/AboutSection";
import { GoogleReviewsSection } from "@/components/GoogleReviewsSection";
import { FaqSeoSection } from "@/components/FaqSeoSection";
import { FinalCtaFooter } from "@/components/FinalCtaFooter";
import { FloatingWhatsApp } from "@/components/FloatingWhatsApp";
import {
  FAQ_ITEMS,
  GOOGLE_REVIEW_COUNT,
  SERVICES,
} from "@/lib/nutrition-data";

export default function HomePage() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalBusiness",
        name: "Laís Leal | Nutricionista",
        url: "https://laislealnutri.com.br",
        telephone: "+55-11-91790-8668",
        description:
          "Acompanhamento nutricional individualizado com a Dra. Laís Leal (CRN-3 71644) para emagrecimento sustentável, atletas, gestantes e reeducação alimentar.",
        medicalSpecialty: "Nutrition",
        areaServed: "BR",
        aggregateRating: {
          "@type": "AggregateRating",
          ratingValue: "5.0",
          reviewCount: String(GOOGLE_REVIEW_COUNT),
          bestRating: "5",
        },
        availableService: SERVICES.map((s) => ({
          "@type": "MedicalProcedure",
          name: s.title,
          description: s.description,
        })),
      },
      {
        "@type": "FAQPage",
        mainEntity: FAQ_ITEMS.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer,
          },
        })),
      },
    ],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
      />
      <NoiseOverlay />
      <Navbar />
      <main className="flex-1">
        <HeroSection />
        <MarqueeStrip />
        <MethodologyPinnedSection />
        <ServicesSection />
        <InteractiveQuizSection />
        <AboutSection />
        <GoogleReviewsSection />
        <FaqSeoSection />
      </main>
      <FinalCtaFooter />
      <FloatingWhatsApp />
    </>
  );
}

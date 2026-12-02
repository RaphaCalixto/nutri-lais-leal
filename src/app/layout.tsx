import type { Metadata } from "next";
import { Fraunces, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  axes: ["SOFT", "WONK", "opsz"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  display: "swap",
});

const jetbrains = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
  display: "swap",
});

const SITE_URL = "https://laislealnutri.com.br";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Lais Leal Nutricionista | Emagrecimento, Atletas, Gestantes e Rotina Real",
    template: "%s | Lais Leal Nutricionista",
  },
  description:
    "Acompanhamento nutricional individualizado com a nutricionista Lais Leal. Planos alimentares reais para emagrecimento sustentável, performance esportiva para atletas, gestantes e saúde no dia a dia. Atendimento online e presencial.",
  keywords: [
    "nutricionista Lais Leal",
    "nutricionista emagrecimento sustentável",
    "nutricionista esportiva para atletas",
    "nutricionista para gestantes",
    "reeducação alimentar sem terrorismo",
    "acompanhamento nutricional personalizado",
    "consulta nutricional online e presencial",
    "nutricionista clínica saúde intestinal",
  ],
  authors: [{ name: "Lais Leal" }],
  creator: "Lais Leal Nutricionista",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "Lais Leal Nutricionista",
    title: "Lais Leal Nutricionista — Nutrição real para cada fase da sua vida",
    description:
      "Emagrecimento sem efeito sanfona, nutrição esportiva, acompanhamento na gestação e alimentação prática para quem tem rotina corrida.",
    images: [
      {
        url: "/images/hero-editorial.jpg",
        width: 1200,
        height: 630,
        alt: "Mesa editorial de alimentação natural e equilibrada — Lais Leal Nutricionista",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Lais Leal Nutricionista | Nutrição Clínica, Esportiva e Materno-Infantil",
    description:
      "Planos alimentares práticos baseados em ciência e na sua rotina real. Emagrecimento, atletas, gestantes e saúde diária.",
    images: ["/images/hero-editorial.jpg"],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${fraunces.variable} ${jakarta.variable} ${jetbrains.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#fafbf8] text-[#172b20] selection:bg-[#cde4d4] selection:text-[#172b20]">
        {children}
      </body>
    </html>
  );
}

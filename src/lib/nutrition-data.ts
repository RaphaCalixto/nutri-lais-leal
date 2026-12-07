export interface ServiceItem {
  id: string;
  slug: string;
  tag: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: string[];
  forWho: string;
  shape: "arch" | "chamfer" | "leaf" | "banner";
  surface: "white" | "sage";
  whatsappTopic: string;
  image: string;
  imageAlt: string;
}

export interface MethodologyStep {
  step: string;
  label: string;
  badge: string;
  title: string;
  description: string;
  deliverable: string;
  metricLabel: string;
  visualFocus: string;
  theme: "white" | "dark";
  image: string;
  imageAlt: string;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export interface GoogleReviewItem {
  author: string;
  avatar: string;
  rating: number;
  timeAgo: string;
  text: string;
}

export const WHATSAPP_NUMBER = "5511917908668";
export const CONTACT_EMAIL = "laislealm@hotmail.com";
export const INSTAGRAM_HANDLE = "@nutrilaisleal";
export const INSTAGRAM_URL = "https://www.instagram.com/nutrilaisleal/";
export const CRN_LABEL = "CRN-3 71644";
export const GOOGLE_RATING = "5,0";
export const GOOGLE_REVIEW_COUNT = 140;
export const GOOGLE_REVIEWS_URL =
  "https://www.google.com/search?hl=pt-br&kgmid=/g/11tj20fznh&q=La%C3%ADs+Leal+%7C+Nutricionista#lrd=0x22834495557bca9d:0x7474a9dfbdb93ee6,1,,,,";

export const GOOGLE_REVIEWS: GoogleReviewItem[] = [
  {
    author: "Stefany Oliveira",
    avatar: "/images/reviews/stefany.jpg",
    rating: 5,
    timeAgo: "3 meses atrás",
    text: "Excelente profissional! Muito atenciosa, acolhedora e cuidadosa em entender minhas necessidades e minha rotina. O acompanhamento é personalizado e ela explica tudo de forma clara, sem julgamentos.",
  },
  {
    author: "Paula Pereira",
    avatar: "/images/reviews/paula.jpg",
    rating: 5,
    timeAgo: "3 meses atrás",
    text: "Lais é super atenciosa, me ajudou a criar uma rotina saudável no meio de uma rotina caótica. Fez a minha dieta ficar fácil adaptando aos meus gostos. Nos primeiros 15 dias senti diferença e perdi 4 cm de abdômen.",
  },
  {
    author: "Wellington Francelino",
    avatar: "/images/reviews/wellington.jpg",
    rating: 5,
    timeAgo: "4 meses atrás",
    text: "Excelente profissional, tirou todas as minhas dúvidas e me auxiliou no meu processo de emagrecimento, com um acompanhamento próximo e com uma dieta dentro da minha rotina. Nota 10.",
  },
  {
    author: "Luana Souza",
    avatar: "/images/reviews/luana.jpg",
    rating: 5,
    timeAgo: "4 meses atrás",
    text: "Excelente profissional, atenciosa, tira todas as dúvidas e tem total atenção para montar um plano alimentar de acordo com as nossas restrições.",
  },
  {
    author: "Miin",
    avatar: "/images/reviews/miin.jpg",
    rating: 5,
    timeAgo: "6 meses atrás",
    text: "Ela é simplesmente maravilhosa!! Super atenciosa, tira todas as suas dúvidas, sempre está disponível quando você precisa, respeita sua rotina e seu momento, não força uma mudança radical.",
  },
  {
    author: "Silvio Aurelio",
    avatar: "/images/reviews/silvio.jpg",
    rating: 5,
    timeAgo: "3 meses atrás",
    text: "Excelente profissional, a consulta foi leve e esclarecedora, além de criar um plano alimentar incrível. Obrigado.",
  },
  {
    author: "Darlene Nascimento",
    avatar: "/images/reviews/darlene.jpg",
    rating: 5,
    timeAgo: "3 meses atrás",
    text: "Minha nutricionista maravilhosa, super atenciosa e dedicada, parabéns pelo excelente trabalho.",
  },
  {
    author: "Júlia Mendes",
    avatar: "/images/reviews/julia.jpg",
    rating: 5,
    timeAgo: "10 meses atrás",
    text: "Excelente profissional! Muito gentil, cuidadosa e atenciosa em cada detalhe. Dá pra perceber o carinho que ela tem com os pacientes, sempre explicando tudo com calma. Me senti acolhida logo no primeiro atendimento.",
  },
  {
    author: "Amanda Vital",
    avatar: "/images/reviews/amanda.jpg",
    rating: 5,
    timeAgo: "1 ano atrás",
    text: "Nutricionista maravilhosa, super atenciosa. Escutou sobre as minhas dificuldades em seguir uma dieta e adaptou o plano alimentar com as minhas preferências e levando em consideração a minha rotina.",
  },
  {
    author: "Michelle Nunes",
    avatar: "/images/reviews/michelle.jpg",
    rating: 5,
    timeAgo: "1 ano atrás",
    text: "Adorei o atendimento, me ouviu e me orientou, totalmente diferente de outros profissionais. Procurou saber o que gosto e introduzir coisas novas. Que seu trabalho continue inspirando pessoas.",
  },
  {
    author: "Otavia Lacerda",
    avatar: "/images/reviews/otavia.jpg",
    rating: 5,
    timeAgo: "7 meses atrás",
    text: "Ótima profissional, me atendeu bem e montou um plano alimentar que foi possível realizar.",
  },
  {
    author: "Lu Figueiredo",
    avatar: "/images/reviews/lu-figueiredo.jpg",
    rating: 5,
    timeAgo: "4 meses atrás",
    text: "Ótimo atendimento. Muito atenciosa!",
  },
  {
    author: "Psicóloga Érica Santos",
    avatar: "/images/reviews/erica.jpg",
    rating: 5,
    timeAgo: "1 ano atrás",
    text: "Excelente profissional, super atenciosa e dedicada. Me senti muito confortável na consulta para expressar minhas inseguranças e desafios, me fazendo entender que a comida é nossa aliada.",
  },
  {
    author: "Amannda R. Amaral",
    avatar: "/images/reviews/amannda-amaral.jpg",
    rating: 5,
    timeAgo: "6 meses atrás",
    text: "Foi maravilhosa! Dra. Lais é uma excelente profissional!!!!!",
  },
  {
    author: "rodrigo t. grow",
    avatar: "/images/reviews/rodrigo.jpg",
    rating: 5,
    timeAgo: "6 meses atrás",
    text: "Muito bom o atendimento, educada, atenciosa e demonstra muita segurança no que faz... recomendo.",
  },
];

export function buildWhatsAppLink(customMessage: string): string {
  const encoded = encodeURIComponent(customMessage);
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encoded}`;
}

export const MARQUEE_TOPICS: string[] = [
  "Emagrecimento Sustentável",
  "Nutrição Esportiva & Atletas",
  "Acompanhamento para Gestantes",
  "Rotina Real & Reeducação",
  "Saúde Intestinal & Clínica",
  "Hipertrofia & Recomposição",
  "Consulta Online e Presencial",
  "Nutrição Materno-Infantil",
];

export const SERVICES: ServiceItem[] = [
  {
    id: "emagrecimento",
    slug: "emagrecimento-sustentavel",
    tag: "01 · EMAGRECIMENTO",
    title: "Emagrecimento Sustentável & Recomposição",
    subtitle: "Perder gordura preservando massa magra e paz à mesa",
    description:
      "Estratégia metabólica desenhada para reduzir medidas sem ciclos de restrição severa. Ajustamos saciedade, densidade nutricional e prazer alimentar para que o resultado permaneça na sua rotina real.",
    highlights: [
      "Déficit calórico calculado sem passar fome",
      "Preservação de massa muscular e energia diária",
      "Estratégias para finais de semana e viagens",
    ],
    forWho: "Para quem já tentou dietas restritivas e quer resultado definitivo.",
    shape: "arch",
    surface: "sage",
    whatsappTopic: "Emagrecimento Sustentável e Recomposição Corporal",
    image: "/images/services/service-emagrecimento.jpg",
    imageAlt: "Prato colorido e equilibrado para emagrecimento saudável com vegetais e proteína",
  },
  {
    id: "atletas",
    slug: "nutricao-esportiva-atletas",
    tag: "02 · PERFORMANCE",
    title: "Nutrição Esportiva para Atletas",
    subtitle: "Combustível preciso para treino, prova e recuperação",
    description:
      "Periodização nutricional alinhada ao seu volume de treinos — corrida, ciclismo, crossfit, musculação ou esportes de quadra. Ajuste fino de macronutrientes, hidratação e suplementação baseada em evidência.",
    highlights: [
      "Timing de carboidratos pré, intra e pós-treino",
      "Protocolo de hidratação e eletrólitos para provas",
      "Suplementação enxuta com respaldo científico",
    ],
    forWho: "Atletas amadores e competitivos que buscam rendimento e recuperação.",
    shape: "chamfer",
    surface: "white",
    whatsappTopic: "Nutrição Esportiva e Performance para Atletas",
    image: "/images/services/athlete-running.jpg",
    imageAlt: "Atleta correndo ao ar livre em parque arborizado durante treino de alta performance",
  },
  {
    id: "gestantes",
    slug: "nutricao-para-gestantes",
    tag: "03 · MATERNO-INFANTIL",
    title: "Acompanhamento para Gestantes & Pós-Parto",
    subtitle: "Nutrição segura em cada trimestre e na amamentação",
    description:
      "Cuidado acolhedor desde o planejamento da gestação até o puerpério. Controlamos enjoos, ganho de peso adequado, prevenção de diabetes gestacional e aporte exato de micronutrientes para mãe e bebê.",
    highlights: [
      "Cardápio adaptado às aversões e desejos de cada trimestre",
      "Suplementação gestacional individualizada por exames",
      "Suporte nutricional para lactação e recuperação pós-parto",
    ],
    forWho: "Tentantes, gestantes em qualquer trimestre e mães no pós-parto.",
    shape: "leaf",
    surface: "sage",
    whatsappTopic: "Acompanhamento Nutricional para Gestantes",
    image: "/images/services/service-gestantes.jpg",
    imageAlt: "Gestante sorrindo enquanto faz um café da manhã nutritivo com frutas",
  },
  {
    id: "online-presencial",
    slug: "consulta-nutricional-online-presencial",
    tag: "04 · ATENDIMENTO COMPLETO",
    title: "Consulta Online & Presencial com Acompanhamento Contínuo",
    subtitle: "Para rotina cotidiana, saúde clínica e qualquer objetivo — onde você estiver",
    description:
      "Atendimento por videochamada em alta definição para todo o Brasil e exterior, ou consulta presencial no consultório com avaliação física completa. Ideal também para quem busca organizar refeições do dia a dia, equilibrar exames e ganhar saúde com praticidade.",
    highlights: [
      "Plano alimentar interativo entregue no aplicativo em até 48h",
      "Avaliação física presencial ou protocolo guiado de medidas à distância",
      "Suporte contínuo entre consultas para ajustar a rota na vida real",
    ],
    forWho: "Pacientes no consultório ou em qualquer lugar do mundo via teleconsulta.",
    shape: "banner",
    surface: "white",
    whatsappTopic: "Agendamento de Consulta Online ou Presencial",
    image: "/images/services/service-banner-atendimento.jpg",
    imageAlt: "Ambiente de consulta nutricional online e presencial com notebook, caderno e alimentos frescos",
  },
];

export const METHODOLOGY_STEPS: MethodologyStep[] = [
  {
    step: "01",
    label: "ETAPA 01 · ESCUTA",
    badge: "Anamnese & Exames",
    title: "Escuta Clínica & Leitura de Exames",
    description:
      "Mapeamos seu histórico, rotina, horários, exames laboratoriais e relação com a comida antes de prescrever qualquer grama ou caloria.",
    deliverable: "Protocolo Dra. Lais Leal",
    metricLabel: "01 / 04",
    visualFocus: "Raio-X Completo",
    theme: "white",
    image: "/images/method/method-01-escuta.jpg",
    imageAlt: "Caderno de anamnese clínica, exames laboratoriais e chá fresco sobre a mesa",
  },
  {
    step: "02",
    label: "ETAPA 02 · PLANO VIVO",
    badge: "Personalização Real",
    title: "Cardápio Vivo & Gastronomia Leve",
    description:
      "Você recebe um plano prático com comida de mercado, lista de substituições inteligentes e receitas rápidas que cabem no seu dia.",
    deliverable: "App + Lista de Trocas",
    metricLabel: "02 / 04",
    visualFocus: "Arquitetura Alimentar",
    theme: "dark",
    image: "/images/method/method-02-plano.jpg",
    imageAlt: "Ingredientes frescos e coloridos organizados para montagem do plano alimentar",
  },
  {
    step: "03",
    label: "ETAPA 03 · SUPORTE",
    badge: "Ajustes em Tempo Real",
    title: "Acompanhamento Entre Consultas",
    description:
      "Canal direto para ajustar treinos, viagens, enjoos na gestação ou semanas atípicas sem perder o ritmo nem a tranquilidade.",
    deliverable: "Suporte Direto & Aplicativo",
    metricLabel: "03 / 04",
    visualFocus: "Adaptação Contínua",
    theme: "white",
    image: "/images/method/method-03-acompanhamento.jpg",
    imageAlt: "Paciente conferindo plano alimentar no celular em cozinha iluminada",
  },
  {
    step: "04",
    label: "ETAPA 04 · AUTONOMIA",
    badge: "Autonomia Duradoura",
    title: "Liberdade Alimentar Sem Efeito Sanfona",
    description:
      "Consolidamos hábitos para você montar seu próprio prato em qualquer restaurante, viagem ou fase da vida com segurança e saúde.",
    deliverable: "Resultados Sustentáveis",
    metricLabel: "04 / 04",
    visualFocus: "Liberdade à Mesa",
    theme: "dark",
    image: "/images/method/method-04-autonomia.jpg",
    imageAlt: "Mesa iluminada com refeição caseira equilibrada e prazerosa",
  },
];

export const QUIZ_OPTIONS = [
  {
    id: "emagrecimento",
    label: "Emagrecimento",
    title: "Quero emagrecer sem efeito sanfona",
    focus: "Redução de gordura corporal com saciedade e preservação muscular.",
    nextStep: "Faremos avaliação metabólica e cálculo de déficit confortável para sua rotina.",
    image: "/images/services/service-emagrecimento.jpg",
    imageAlt: "Prato equilibrado para emagrecimento sustentável",
  },
  {
    id: "atleta",
    label: "Atleta / Esporte",
    title: "Quero melhorar minha performance nos treinos",
    focus: "Periodização energética, hidratação e suplementação baseada em evidência.",
    nextStep: "Mapearemos sua planilha semanal de treinos para ajustar carboidratos e recuperação.",
    image: "/images/services/athlete-running.jpg",
    imageAlt: "Atleta praticando corrida ao ar livre para performance esportiva",
  },
  {
    id: "gestante",
    label: "Gestação / Pós-parto",
    title: "Estou gestante ou planejando engravidar",
    focus: "Nutrição segura por trimestre, controle de sintomas e suporte na amamentação.",
    nextStep: "Alinharemos seus exames gestacionais e cardápio adaptado às fases do bebê.",
    image: "/images/services/service-gestantes.jpg",
    imageAlt: "Acompanhamento nutricional acolhedor para gestantes",
  },
  {
    id: "rotina",
    label: "Rotina & Saúde",
    title: "Quero organizar minha alimentação no dia a dia",
    focus: "Mais energia, intestino regulado, exames em dia e praticidade nas refeições.",
    nextStep: "Estruturaremos refeições simples com opções de mercado, trabalho e fins de semana.",
    image: "/images/services/service-rotina.jpg",
    imageAlt: "Alimentação prática para a rotina diária",
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    question: "Preciso cortar carboidratos ou alimentos que gosto para emagrecer?",
    answer:
      "Não. O emagrecimento sustentável acontece pelo balanço energético adequado aliado à qualidade nutricional e saciedade. Arroz, feijão, pão e refeições sociais podem fazer parte do plano nas proporções certas para o seu objetivo.",
  },
  {
    question: "A nutricionista esportiva atende atletas amadores ou só profissionais?",
    answer:
      "Atendo tanto atletas competitivos quanto praticantes amadores de corrida, musculação, ciclismo, crossfit e natação. Se você treina com regularidade e quer mais disposição, recuperação muscular e melhora de tempo ou carga, a nutrição esportiva faz toda diferença.",
  },
  {
    question: "Quando devo iniciar o acompanhamento nutricional na gestação?",
    answer:
      "O ideal é começar já na fase de tentativas ou logo no primeiro trimestre para garantir reservas adequadas de ferro, folato, cálcio, ômega-3 e vitamina D. Porém, é possível e muito benéfico iniciar em qualquer semana da gestação ou no pós-parto.",
  },
  {
    question: "A consulta nutricional online tem a mesma qualidade da presencial?",
    answer:
      "Sim. A anamnese clínica, análise de exames laboratoriais, construção personalizada do plano alimentar em aplicativo e acompanhamento contínuo são idênticos. Na modalidade online, orientamos também como acompanhar medidas e evolução de forma simples em casa.",
  },
  {
    question: "Em quanto tempo recebo meu plano alimentar após a consulta?",
    answer:
      "Durante a consulta já alinhamos a estrutura das suas refeições e prioridades. O plano completo, com lista de substituições e orientações personalizadas, é liberado no aplicativo em até 48 horas úteis.",
  },
  {
    question: "Preciso levar exames de sangue na primeira consulta?",
    answer:
      "Se você tiver exames realizados nos últimos 6 meses, eles ajudam bastante na avaliação inicial. Caso não tenha, não se preocupe: faço a solicitação dos exames necessários durante a primeira consulta.",
  },
];

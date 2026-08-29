export const MODE_REMOTE_COLORS = {
  warmWhite: "#F7F3EC",
  softBlack: "#11110F",
  skyBlue: "#79C7E8",
  sunsetOrange: "#FF7648",
  tropicalGreen: "#356B55",
} as const;

export const MODE_REMOTE_NAV_DESKTOP = [
  { label: "Qué vas a aprender", href: "#como-funciona" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Preguntas frecuentes", href: "#faq" },
] as const;

export const MODE_REMOTE_NAV_MOBILE = [
  { label: "Qué vas a aprender", href: "#como-funciona" },
  { label: "Sobre nosotros", href: "#nosotros" },
  { label: "Preguntas frecuentes", href: "#faq" },
] as const;

/** @deprecated Usar MODE_REMOTE_NAV_DESKTOP o MODE_REMOTE_NAV_MOBILE */
export const MODE_REMOTE_NAV = MODE_REMOTE_NAV_MOBILE;

export const MODE_REMOTE_CTA = {
  label: "Acceder al curso",
  href: "#precio",
} as const;

export const MODE_REMOTE_HERO = {
  eyebrowPrimary: "MODO REMOTO · CURSO ONLINE",
  eyebrowSecondary: "Trabajo online · Freelancing · Viajes",
  titleLine1: "Aprendé a trabajar online",
  titleLine2: "para vivir viajando.",
  handwritten: "Empezá con lo que ya sabés.",
  quickInfo: ["Curso pregrabado", "Acceso de por vida", "Soporte por chat"] as const,
  ctaPrimary: { label: "Acceder al curso", href: "#precio" },
  ctaSecondary: { label: "Deslizá para descubrir", href: "#problema" },
  scrollHint: "Deslizá para descubrir",
  mobileBackground: "/mode-remoto/images/hero-mobile.png",
} as const;

export const MODE_REMOTE_MEDIA = {
  main: {
    video: "",
    poster: "/mode-remoto/images/banner-en-remoto.png",
    label: "En movimiento",
    tag: "Trabajo online",
  },
  secondary01: {
    video: "",
    poster: "/mode-remoto/images/hero-freelance.png",
    label: "En ruta",
    tag: "Freelance",
  },
  secondary02: {
    video: "",
    poster: "/mode-remoto/images/hero-trabajo-online.png",
    label: "Remoto",
    tag: "Trabajo online",
  },
} as const;

export const MODE_REMOTE_PAIN = {
  titleLine1: "Querés viajar.",
  titleLine2: "Pero algo siempre te detiene.",
  handwritten: "Y casi nunca es la falta de ganas.",
  situations: [
    {
      number: "01",
      text: "Querés viajar, pero no sabés cómo generar ingresos mientras estás lejos de casa.",
      tag: "Ingresos",
      image: "/mode-remoto/images/vivir-viajando-01.png",
      imageAlt: "Aventura en un mirador costero durante un viaje",
    },
    {
      number: "02",
      text: "Tenés habilidades y experiencia, pero no sabés cómo convertirlas en un trabajo online.",
      tag: "Habilidades",
      image: "/mode-remoto/images/vivir-viajando-02.png",
      imageAlt: "Trabajo remoto desde un café con notebook y laptop",
    },
    {
      number: "03",
      text: "Ves a otras personas viviendo como nómadas digitales, pero no encontrás un punto de partida claro.",
      tag: "Comparación",
      image: "/mode-remoto/images/vivir-viajando-03.png",
      imageAlt: "Amigos en la playa después de surfear",
    },
    {
      number: "04",
      text: "Pensás que necesitás mucho dinero, miles de seguidores o una profesión perfecta para empezar.",
      tag: "Mitología",
      image: "/mode-remoto/images/vivir-viajando-04.png",
      imageAlt: "Planificación y trabajo online desde un coworking",
    },
  ],
} as const;

export const MODE_REMOTE_SOLUTION = {
  titleLine1: "El primer paso no es comprar un pasaje.",
  titleLine2: "Es aprender a construir una forma de trabajo que pueda viajar con vos.",
  handwritten: "Eso es Modo Remoto.",
  description:
    "Un curso práctico para empezar a buscar oportunidades online, organizarte mejor y descubrir formas más accesibles de vivir viajando.",
  cta: { label: "Ver cómo funciona", href: "#como-funciona" },
} as const;

export const MODE_REMOTE_SEO = {
  title: "Modo Remoto | Empezá a trabajar online y viví viajando",
  description:
    "Aprendé los primeros pasos para buscar oportunidades de trabajo online, comenzar como freelance y organizar una vida viajando con Modo Remoto.",
} as const;

// ─── Configuración comercial ───────────────────────────────────────────────

export const modeRemoteConfig = {
  currentPrice: 16.99,
  regularPrice: 30,
  currency: "USD",
  checkoutUrl:
    "https://pay.hotmart.com/U105906543L?off=at1zevu8&hotfeature=51&_hi=eyJjaWQiOiIxNzczMjQ1ODMyMjgxMzU1NDA5MzY3NjcwOTA5NjAwIiwiYmlkIjoiMTc3MzI0NTgzMjI4MTM1NTQwOTM2NzY3MDkwOTYwMCIsInNpZCI6IjI5NzI1ZGFkNDEyYzQ0NTBiZTAwMzIyYmQ0Y2Y0MTBhIn0=.1785254137999",
  whatsappNumber: "5491173630067",
  whatsappMessage:
    "Hola Samuel y Agus, estuve viendo Modo Remoto y me gustaría hacerles una consulta antes de acceder al curso.",
  /** Completar con las URLs reales de Instagram antes del lanzamiento. */
  samuelInstagramUrl: "",
  aguasantaInstagramUrl: "",
} as const;

export function getWhatsAppUrl() {
  const encoded = encodeURIComponent(modeRemoteConfig.whatsappMessage);
  return `https://wa.me/${modeRemoteConfig.whatsappNumber}?text=${encoded}`;
}

/** TODO: Validar cifras con Samuel y Aguasanta antes de publicar en producción */
export const provisionalMetrics = {
  yearsWorkingOnline: 4,
  destinationsVisited: 18,
  collaborationsCompleted: 25,
  isConfirmed: false,
} as const;

// ─── Cómo funciona ─────────────────────────────────────────────────────────

export const MODE_REMOTE_HOW_IT_WORKS = {
  eyebrow: "Una ruta práctica para empezar",
  title: "No necesitás tener toda tu vida resuelta para dar el primer paso.",
  description:
    "Modo Remoto reúne lo que Samuel y Aguasanta aprendieron buscando trabajos online, organizando su vida en movimiento y encontrando formas de viajar con menos gastos.",
  handwritten: "Empezá con lo que ya sabés.",
  creatorsTransition: {
    title: "¿Quién te enseña todo esto?",
    description:
      "Dos personas que construyeron su forma de trabajar mientras conocían nuevos lugares, clientes y proyectos.",
    handwritten: "Lo aprendieron haciéndolo.",
  },
} as const;

export type CoursePillarTheme = "sky" | "green" | "orange";

export type CoursePillar = {
  id: string;
  label: string;
  title: string;
  text: string;
  points: readonly string[];
  handwritten: string;
  progress: string;
  theme: CoursePillarTheme;
  media: {
    image: string;
    video: string;
    tags: readonly string[];
    alt: string;
  };
};

export const MODE_REMOTE_PILLARS: readonly CoursePillar[] = [
  {
    id: "online-work",
    label: "01 — Trabajo online",
    title: "Encontrá una forma de generar ingresos que pueda moverse con vos.",
    text: "Aprendé los primeros pasos para buscar trabajos remotos, presentarte como freelance y detectar oportunidades que puedas realizar desde cualquier lugar.",
    points: [
      "Dónde buscar oportunidades online.",
      "Cómo presentarte como candidato o freelance.",
      "Plantilla de CV para comenzar.",
      "Cómo reconocer habilidades que pueden utilizarse de forma remota.",
    ],
    handwritten: "Tu punto de partida.",
    progress: "1/3",
    theme: "sky",
    media: {
      image: "/mode-remoto/images/vivir-viajando-02.png",
      video: "",
      tags: ["Remoto", "Freelance", "Primer cliente"],
      alt: "Trabajo remoto desde un café con notebook",
    },
  },
  {
    id: "organization",
    label: "02 — Organización",
    title: "Aprendé a trabajar sin dejar que el viaje se convierta en caos.",
    text: "Organizá tus tiempos, tus finanzas y tus responsabilidades para combinar trabajo, traslados y nuevas experiencias de una forma sostenible.",
    points: [
      "Organización financiera antes del viaje.",
      "Manejo del tiempo durante los traslados.",
      "Planificación de trabajo y destinos.",
      "Herramientas para mantener una rutina flexible.",
    ],
    handwritten: "Libertad también es organización.",
    progress: "2/3",
    theme: "green",
    media: {
      image: "/mode-remoto/images/vivir-viajando-04.png",
      video: "",
      tags: ["Finanzas", "Rutina", "En movimiento"],
      alt: "Planificación y trabajo online desde un coworking",
    },
  },
  {
    id: "travel-less",
    label: "03 — Viajar gastando menos",
    title: "Descubrí oportunidades que pueden reducir el costo de tu viaje.",
    text: "Conocé formas de intercambiar habilidades por hospedaje, comida o experiencias, y aprendé cómo presentar propuestas a alojamientos y proyectos turísticos.",
    points: [
      "Intercambios de trabajo por alojamiento.",
      "Colaboraciones con hoteles y experiencias.",
      "Creación de contenido para proyectos turísticos.",
      "Uso de otras habilidades además de las redes sociales.",
    ],
    handwritten: "No todo se paga con dinero.",
    progress: "3/3",
    theme: "orange",
    media: {
      image: "/mode-remoto/images/vivir-viajando-01.png",
      video: "",
      tags: ["Hospedaje", "Colaboración", "Experiencias"],
      alt: "Aventura en un mirador costero durante un viaje",
    },
  },
] as const;

export const PILLAR_THEME_STYLES: Record<
  CoursePillarTheme,
  { bg: string; accent: string; border: string; dot: string }
> = {
  sky: {
    bg: "bg-mr-warm-white",
    accent: "text-mr-tropical-green",
    border: "border-mr-soft-black/10",
    dot: "bg-mr-tropical-green",
  },
  green: {
    bg: "bg-mr-warm-white",
    accent: "text-mr-tropical-green",
    border: "border-mr-soft-black/10",
    dot: "bg-mr-tropical-green",
  },
  orange: {
    bg: "bg-mr-warm-white",
    accent: "text-mr-sunset-orange",
    border: "border-mr-soft-black/10",
    dot: "bg-mr-sunset-orange",
  },
};

// ─── Creadores ─────────────────────────────────────────────────────────────

export const MODE_REMOTE_CREATORS = {
  titleLine1: "No lo aprendimos en una oficina.",
  titleLine2: "Lo aprendimos trabajando y viajando.",
  intro:
    "Samuel y Aguasanta crearon Modo Remoto para compartir los pasos, herramientas y aprendizajes que les permitieron combinar trabajos online, proyectos freelance, colaboraciones y viajes.",
  metricsTitle: "Experiencia construida en movimiento",
  priceTransition: {
    line1: "Podés seguir esperando el momento perfecto.",
    line2: "O podés empezar a prepararte hoy.",
    handwritten: "Un paso a la vez.",
  },
} as const;

export type CreatorSocialLink = {
  label: string;
  href: string;
};

export type CreatorProfile = {
  id: string;
  name: string;
  role: string;
  description: string;
  tags: readonly string[];
  socialLinks?: readonly CreatorSocialLink[];
  media: {
    image: string;
    video: string;
    alt: string;
  };
  secondaryImage?: string;
  isConfirmed?: boolean;
};

export function isModoRemotoDev() {
  return process.env.NODE_ENV === "development";
}

export function shouldShowProvisionalMetrics() {
  // Solo publicar métricas cuando estén confirmadas (evita card SaaS provisional).
  return provisionalMetrics.isConfirmed;
}

export function getVisibleEvidenceItems() {
  if (isModoRemotoDev()) return evidenceItems;
  return evidenceItems.filter((item) => item.isConfirmed);
}

export function getModoRemotoSiteOrigin() {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "");
  if (siteUrl) return siteUrl;
  const baseUrl = process.env.NEXT_PUBLIC_BASE_URL?.replace(/\/+$/, "");
  if (baseUrl) return baseUrl;
  if (process.env.VERCEL_URL) return `https://${process.env.VERCEL_URL}`;
  return undefined;
}

export function getModoRemotoCanonicalUrl() {
  const origin = getModoRemotoSiteOrigin();
  return origin ? `${origin}/` : undefined;
}

export const MODE_REMOTE_CREATOR_PROFILES: readonly CreatorProfile[] = [
  {
    id: "samuel",
    name: "Samuel",
    role: "Creador de contenido y nómada digital",
    description:
      "Samuel trabaja en creación de contenido, producción audiovisual y proyectos digitales. A lo largo de sus viajes desarrolló colaboraciones con alojamientos, marcas y experiencias turísticas mientras construía una forma de trabajo adaptable a distintos destinos.",
    tags: ["Contenido", "Video", "Drone", "Proyectos digitales", "Colaboraciones"],
    socialLinks: modeRemoteConfig.samuelInstagramUrl
      ? [{ label: "Instagram", href: modeRemoteConfig.samuelInstagramUrl }]
      : [],
    media: {
      image: "/mode-remoto/images/samuel-01.png",
      video: "",
      alt: "Samuel en un mirador de montaña durante un viaje",
    },
    secondaryImage: "/mode-remoto/images/samuel-02.png",
    isConfirmed: true,
  },
  {
    id: "aguasanta",
    name: "Aguasanta",
    role: "Cocreadora de Modo Remoto",
    description:
      "Aguasanta es cocreadora de Modo Remoto. Comparte aprendizajes sobre organización de viajes, intercambios y una vida laboral en movimiento que fueron parte de la experiencia detrás del curso.",
    tags: ["Organización", "Viajes", "Intercambios", "Planificación"],
    socialLinks: modeRemoteConfig.aguasantaInstagramUrl
      ? [{ label: "Instagram", href: modeRemoteConfig.aguasantaInstagramUrl }]
      : [],
    media: {
      image: "/mode-remoto/images/aguasanta-01.webp",
      video: "",
      alt: "Aguasanta, cocreadora de Modo Remoto",
    },
    secondaryImage: "/mode-remoto/images/aguasanta-02.png",
    isConfirmed: true,
  },
] as const;

export const MODE_REMOTE_METRICS = [
  {
    value: `${provisionalMetrics.yearsWorkingOnline} años`,
    label: "trabajando online",
  },
  {
    value: `${provisionalMetrics.destinationsVisited}+`,
    label: "países y destinos",
  },
  {
    value: `${provisionalMetrics.collaborationsCompleted}+`,
    label: "colaboraciones y proyectos",
  },
] as const;

// ─── Precio ──────────────────────────────────────────────────────────────────

export const MODE_REMOTE_PRICING = {
  title: "Empezá a construir tu propio Modo Remoto",
  description:
    "Accedé al curso completo y aprendé los primeros pasos para buscar oportunidades online, organizarte y viajar de una forma más accesible.",
  priceLabel: "Precio especial de lanzamiento",
  paymentNote: "Pago único",
  includes: [
    "Curso completo pregrabado.",
    "Acceso inmediato.",
    "Acceso de por vida.",
    "Soporte por chat con Samuel y Aguasanta.",
    "Acceso desde móvil, tablet y computadora.",
    "Recursos abordados dentro del curso.",
  ],
  ctaPrimary: "Acceder a Modo Remoto",
  hotmartNote: "Pago seguro procesado por Hotmart.",
  ctaWhatsApp: "¿Tenés alguna duda? Escribinos por WhatsApp.",
  floatingTags: ["Acceso inmediato", "Para siempre"],
  sideMedia: {
    image: "/mode-remoto/images/vivir-viajando-03.png",
    alt: "Viaje y trabajo remoto",
  },
} as const;

// ─── Contenido del curso ─────────────────────────────────────────────────────

/** TODO: Reemplazar bloques con el temario oficial cuando Samuel lo confirme */
export const courseContentConfig = {
  isProvisional: true,
} as const;

export type CourseLearningBlock = {
  id: string;
  number: string;
  title: string;
  description: string;
  topics: readonly string[];
  theme: CoursePillarTheme;
  wide?: boolean;
};

export const MODE_REMOTE_COURSE_CONTENT = {
  eyebrow: "Dentro de Modo Remoto",
  title: "Todo lo que necesitás para dejar de mirar desde afuera y empezar a prepararte.",
  description:
    "El curso reúne aprendizajes, herramientas y ejemplos prácticos para ayudarte a buscar oportunidades online, organizar una vida en movimiento y reducir los gastos de tus primeros viajes.",
  handwritten: "Menos teoría. Más claridad.",
  blocksLabel: "Bloques de aprendizaje",
  blocks: [
    {
      id: "starting-point",
      number: "01",
      title: "Encontrá tu punto de partida",
      description:
        "Revisá tus conocimientos, experiencias e intereses para reconocer qué habilidades podrían utilizarse en trabajos remotos o servicios freelance.",
      topics: [
        "Habilidades transferibles.",
        "Experiencias que pueden convertirse en servicios.",
        "Diferentes caminos para trabajar online.",
        "Cómo elegir un punto de partida realista.",
      ],
      theme: "sky",
      wide: true,
    },
    {
      id: "professional-profile",
      number: "02",
      title: "Prepará tu perfil profesional",
      description:
        "Aprendé a presentarte con mayor claridad cuando buscás una oportunidad laboral o freelance.",
      topics: [
        "Plantilla de CV.",
        "Presentación profesional.",
        "Experiencia y habilidades relevantes.",
        "Adaptación del perfil a distintas oportunidades.",
      ],
      theme: "green",
    },
    {
      id: "find-opportunities",
      number: "03",
      title: "Buscá oportunidades online",
      description:
        "Conocé diferentes formas de encontrar empleos remotos, proyectos freelance y trabajos que puedan realizarse desde cualquier lugar.",
      topics: [
        "Dónde buscar.",
        "Cómo analizar una propuesta.",
        "Qué información revisar.",
        "Cómo empezar sin experiencia remota previa.",
      ],
      theme: "orange",
    },
    {
      id: "finances",
      number: "04",
      title: "Organizá tus finanzas",
      description:
        "Prepará una base financiera que te permita tomar decisiones más realistas antes y durante un viaje.",
      topics: [
        "Presupuesto inicial.",
        "Gastos previsibles.",
        "Fondo de respaldo.",
        "Organización de ingresos y costos.",
      ],
      theme: "green",
      wide: true,
    },
    {
      id: "work-while-traveling",
      number: "05",
      title: "Trabajá mientras viajás",
      description:
        "Aprendé a combinar trabajo, horarios, traslados y nuevas experiencias sin perder completamente la rutina.",
      topics: [
        "Planificación semanal.",
        "Conectividad.",
        "Espacios de trabajo.",
        "Organización entre destinos.",
      ],
      theme: "sky",
    },
    {
      id: "travel-less",
      number: "06",
      title: "Viajá gastando menos",
      description:
        "Descubrí intercambios y colaboraciones que pueden reducir los costos de hospedaje, comida y experiencias.",
      topics: [
        "Intercambios de trabajo.",
        "Hospedaje a cambio de habilidades.",
        "Colaboraciones con alojamientos.",
        "Creación de contenido y otros servicios.",
      ],
      theme: "orange",
    },
  ] satisfies readonly CourseLearningBlock[],
} as const;

// ─── Recursos incluidos ──────────────────────────────────────────────────────

/** TODO: Validar recursos exactos con Samuel y Aguasanta */
export const includedResourcesConfig = {
  isConfirmed: false,
} as const;

export const MODE_REMOTE_INCLUDED_RESOURCES = {
  title: "No te llevás solamente videos.",
  description:
    "Modo Remoto incluye recursos que podés volver a consultar mientras preparás tus primeras oportunidades y viajes.",
  handwritten: "Guardalos. Adaptalos. Usalos.",
  resources: [
    { label: "Plantilla de CV", note: "Contenido o recurso abordado dentro del curso" },
    { label: "Guía para buscar oportunidades remotas", note: "Contenido o recurso abordado dentro del curso" },
    { label: "Herramientas para organizar gastos", note: "Contenido o recurso abordado dentro del curso" },
    { label: "Lista de aspectos que revisar antes de viajar", note: "Contenido o recurso abordado dentro del curso" },
    { label: "Ejemplos para presentarte ante alojamientos o proyectos", note: "Contenido o recurso abordado dentro del curso" },
    { label: "Acceso de por vida al contenido", note: "Incluido en la compra" },
    { label: "Soporte por chat con Samuel y Aguasanta", note: "Incluido en la compra" },
  ],
  deskItems: ["CV", "Notas", "Mapa", "Presupuesto", "Mensajes", "Calendario", "Laptop"],
} as const;

// ─── Para quién es / no es ───────────────────────────────────────────────────

export const MODE_REMOTE_AUDIENCE = {
  id: "para-quien",
  titlePositive: "Modo Remoto puede ser para vos si…",
  positiveItems: [
    "Querés empezar a trabajar online pero no sabés por dónde comenzar.",
    "Tenés habilidades o experiencia, pero todavía no sabés cómo utilizarlas de forma remota.",
    "Querés conseguir tus primeros trabajos freelance.",
    "Te gustaría vivir viajando y necesitás aprender a organizarte.",
    "Querés conocer formas más accesibles de viajar.",
    "Buscás una guía inicial, práctica y fácil de seguir.",
    "Estás dispuesto a aplicar lo aprendido y construir tu propio proceso.",
  ],
  titleNegative: "Probablemente no sea para vos si…",
  negativeItems: [
    "Buscás una fórmula para ganar dinero sin trabajar.",
    "Esperás conseguir un empleo o clientes de manera automática.",
    "Querés resultados inmediatos sin practicar ni postularte.",
    "Necesitás una mentoría individual completamente personalizada.",
    "Buscás una profesión completa enseñada desde nivel inicial hasta experto.",
    "Esperás que Samuel y Aguasanta consigan oportunidades por vos.",
  ],
  closing: "Modo Remoto te muestra un punto de partida. Lo que construyas después depende de cómo lo apliques.",
  handwritten: "Sin promesas mágicas.",
} as const;

// ─── Evidencia ───────────────────────────────────────────────────────────────

export type EvidenceItem = {
  id: string;
  title: string;
  category: string;
  location?: string;
  year?: string;
  client?: string;
  description?: string;
  image: string;
  video?: string;
  isConfirmed: boolean;
  aspect?: "square" | "portrait" | "landscape";
};

/** TODO: Validar cada proyecto con datos reales antes de publicar */
export const evidenceItems: readonly EvidenceItem[] = [
  {
    id: "project-01",
    title: "Producción audiovisual",
    category: "Contenido",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-01.webp",
    video: "/mode-remoto/evidence/project-01.mp4",
    isConfirmed: false,
    aspect: "landscape",
  },
  {
    id: "project-02",
    title: "Colaboración con alojamiento",
    category: "Colaboración",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-02.webp",
    video: "/mode-remoto/evidence/project-02.mp4",
    isConfirmed: false,
    aspect: "portrait",
  },
  {
    id: "project-03",
    title: "Trabajo digital en movimiento",
    category: "Remoto",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-03.webp",
    video: "/mode-remoto/evidence/project-03.mp4",
    isConfirmed: false,
    aspect: "square",
  },
  {
    id: "project-04",
    title: "Producción con drone",
    category: "Video",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-04.webp",
    isConfirmed: false,
    aspect: "landscape",
  },
  {
    id: "project-05",
    title: "Experiencia turística",
    category: "Experiencias",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-05.webp",
    isConfirmed: false,
    aspect: "portrait",
  },
  {
    id: "project-06",
    title: "Espacio de trabajo",
    category: "Trabajo remoto",
    location: "Destino por confirmar",
    year: "2026",
    image: "/mode-remoto/evidence/project-06.webp",
    isConfirmed: false,
    aspect: "landscape",
  },
];

export const MODE_REMOTE_EVIDENCE = {
  eyebrow: "Experiencia real",
  title: "Modo Remoto nació de trabajos, viajes, pruebas y errores.",
  description:
    "Samuel y Aguasanta no empezaron sabiendo exactamente cómo hacerlo. Fueron construyendo su forma de trabajar mientras conocían nuevos destinos, colaboraban con proyectos y aprendían a organizar una vida en movimiento.",
  handwritten: "Primero lo vivieron.",
} as const;

// ─── Testimonios ─────────────────────────────────────────────────────────────

export type Testimonial = {
  id: string;
  name: string;
  photo?: string;
  country?: string;
  text: string;
  result?: string;
  opportunityType?: string;
  videoUrl?: string;
  isVerified: boolean;
};

export const testimonials: readonly Testimonial[] = [];

// ─── FAQ ─────────────────────────────────────────────────────────────────────

export const MODE_REMOTE_FAQ = [
  {
    id: "experience",
    question: "¿Necesito experiencia trabajando online?",
    answer:
      "No. Modo Remoto está pensado como un punto de partida para personas que todavía no tienen experiencia remota o freelance. El curso te ayuda a entender diferentes caminos y comenzar a preparar tu perfil.",
  },
  {
    id: "guarantee-work",
    question: "¿El curso me garantiza conseguir trabajo?",
    answer:
      "No. El curso te brinda herramientas, ideas y pasos prácticos, pero conseguir un empleo, cliente o colaboración depende de tu perfil, tu constancia, tus postulaciones y las oportunidades disponibles.",
  },
  {
    id: "followers",
    question: "¿Necesito miles de seguidores?",
    answer:
      "No. Existen oportunidades que no dependen de tener una audiencia grande. Podés utilizar distintas habilidades, experiencia profesional, creación de contenido u otros servicios.",
  },
  {
    id: "quit-job",
    question: "¿Necesito renunciar a mi trabajo para empezar?",
    answer:
      "No. Podés comenzar a investigar, preparar tu perfil y desarrollar habilidades mientras mantenés tu trabajo o actividad actual.",
  },
  {
    id: "live",
    question: "¿El curso es en vivo?",
    answer: "No. Es un curso pregrabado al que podés acceder a tu propio ritmo.",
  },
  {
    id: "lifetime",
    question: "¿Cuánto tiempo tengo para verlo?",
    answer:
      "El acceso es de por vida, por lo que podés avanzar cuando quieras y volver a consultar el contenido.",
  },
  {
    id: "mobile",
    question: "¿Puedo verlo desde el celular?",
    answer: "Sí. Podés acceder desde celular, tablet o computadora.",
  },
  {
    id: "support",
    question: "¿Incluye soporte?",
    answer:
      "Sí. La compra incluye soporte por chat con Samuel y Aguasanta para consultas relacionadas con el contenido del curso.",
  },
  {
    id: "mentorship",
    question: "¿Incluye una mentoría personalizada?",
    answer:
      "No. Modo Remoto es un curso pregrabado con soporte por chat. No incluye actualmente un proceso individual completo para crear tu portfolio, buscar clientes por vos o desarrollar una profesión desde cero.",
  },
  {
    id: "content-only",
    question: "¿Enseña solamente creación de contenido?",
    answer:
      "No. La creación de contenido es una de las posibilidades, pero el curso también aborda trabajo remoto, freelancing, organización e intercambios utilizando diferentes habilidades.",
  },
  {
    id: "access",
    question: "¿Cómo accedo después de comprar?",
    answer:
      "Después de completar la compra mediante Hotmart, recibirás las instrucciones de acceso en el correo utilizado durante el pago.",
  },
  {
    id: "refund",
    question: "¿Tiene garantía?",
    answer:
      "No. Actualmente Modo Remoto no ofrece una garantía adicional. Antes de comprar, podés revisar toda la información de la página o escribirles a Samuel y Aguasanta por WhatsApp.",
  },
] as const;

// ─── CTA final ───────────────────────────────────────────────────────────────

export const MODE_REMOTE_FINAL_CTA = {
  titleLine1: "No necesitás tener todo resuelto para empezar.",
  titleLine2: "Necesitás un primer paso.",
  handwritten: "Puede ser hoy.",
  description:
    "Accedé a Modo Remoto y empezá a preparar una forma de trabajo que pueda acompañarte en tus próximos viajes.",
  priceLabel: "Precio especial de lanzamiento",
  paymentNote: "Pago único",
  highlights: [
    "Acceso inmediato.",
    "Acceso de por vida.",
    "Soporte por chat.",
    "Disponible en todos tus dispositivos.",
  ],
  ctaPrimary: "Acceder a Modo Remoto",
  ctaSecondary: "Hablar con Samuel y Agus",
  hotmartNote: "Pago seguro procesado por Hotmart.",
  media: {
    image: "/mode-remoto/images/final-cta.webp",
    video: "/mode-remoto/videos/final-cta.mp4",
    alt: "Persona trabajando en un destino de viaje",
  },
} as const;

// ─── Footer ──────────────────────────────────────────────────────────────────

export const MODE_REMOTE_FOOTER = {
  description:
    "Modo Remoto es un curso creado por Samuel y Aguasanta para compartir herramientas, aprendizajes y experiencias sobre trabajo online y viajes.",
  internalLinks: [
    { label: "Qué vas a aprender", href: "#como-funciona" },
    { label: "Sobre nosotros", href: "#nosotros" },
    { label: "Preguntas frecuentes", href: "#faq" },
    { label: "Acceder al curso", href: "#precio" },
  ],
} as const;

export function getCourseJsonLd() {
  const pageUrl = getModoRemotoCanonicalUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Course",
    name: "Modo Remoto",
    description: MODE_REMOTE_SEO.description,
    inLanguage: "es",
    ...(pageUrl ? { url: pageUrl } : {}),
    provider: {
      "@type": "Organization",
      name: "Samuel y Aguasanta",
    },
    offers: {
      "@type": "Offer",
      price: modeRemoteConfig.currentPrice,
      priceCurrency: modeRemoteConfig.currency,
      url: modeRemoteConfig.checkoutUrl,
      availability: "https://schema.org/InStock",
    },
  };
}

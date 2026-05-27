export type ProductVariantOption = {
  label: string;
  value?: string;
  priceModifier?: number;
};

export type ProductVariants = {
  type: string;
  label: string;
  default?: string;
  options: ProductVariantOption[];
};

import type { Locale } from "@/lib/i18n/config";

export type ProductTranslation = {
  title?: string;
  description?: string;
  shortDescription?: string;
  longDescription?: string[];
  features?: string[];
  seo?: {
    title?: string;
    description?: string;
    ogTitle?: string;
    ogDescription?: string;
  };
};

export type Product = {
  id: string;
  slug?: string;
  title: string;
  price: number;
  category: string;
  images: string[];
  description: string;
  shortDescription?: string;
  longDescription?: string[];
  features?: string[];
  freeShipping?: boolean;
  translations?: Partial<Record<Locale, ProductTranslation>>;
  variants?: ProductVariants | ProductVariants[];
};

const PRODUCTS: Product[] = [
  // ===== FISHING PRODUCTS =====
  {
    id: "gn-fishing-001",
    title: "Caña de Pescar Telescópica de Carbono Ultraligera",
    price: 22.90,
    category: "Fishing",
    images: [
          "/assets/images/products/gn-fishing-001/image.webp"
    ],
    description:
      "Varilla telescópica ultraligera para spinning y casting, fabricada en fibra de carbono de alta resistencia. Diseñada para pescadores que buscan sensibilidad, potencia y portabilidad en un solo equipo.",
    features: [
      "Fibra de carbono potente, sensible y ligera",
      "Asiento de carrete reforzado y antideslizante",
      "Anillas guía de cerámica de alta calidad",
      "Diseño telescópico compacto y portátil",
      "Incluye bolsa individual de transporte",
    ],
    translations: {
      en: {
        title: "Ultralight Carbon Telescopic Fishing Rod",
        description:
          "Ultralight telescopic rod for spinning and casting, made from high-strength carbon fiber. Designed for anglers who want sensitivity, power, and portability in one setup.",
        features: [
          "Powerful, sensitive, and lightweight carbon fiber",
          "Reinforced non-slip reel seat",
          "High-quality ceramic guide rings",
          "Compact, portable telescopic design",
          "Includes individual carry bag",
        ],
      },


    },
  },
  {
    id: "gn-fishing-004",
    title: "Caña UL/L para Trucha en Carbono Sólido",
    price: 34.99,
    category: "Fishing",
    images: [
        "/assets/images/products/gn-fishing-004/casting/featured.webp"
    ],
    description:
      "Caña ultraligera diseñada específicamente para pesca de trucha, con máxima sensibilidad para técnicas finesse y señuelos pequeños.",
    features: [
      "Blank de carbono sólido de alta sensibilidad",
      "Punta UL/L flexible y precisa",
      "Peso ultraliviano y equilibrado",
      "Anillas SIC resistentes",
      "Acabados premium",
    ],
    translations: {
      en: {
        title: "UL/L Solid Carbon Trout Rod",
        description:
          "Ultralight rod designed for trout fishing, with maximum sensitivity for finesse techniques and small lures.",
        features: [
          "High-sensitivity solid carbon blank",
          "Flexible, precise UL/L tip",
          "Ultralight, balanced feel",
          "Durable SIC guide rings",
          "Premium finishes",
        ],
      },
      es: {
        title: "Caña UL/L para Trucha en Carbono Sólido",
        description:
          "Caña ultraligera diseñada específicamente para pesca de trucha, con máxima sensibilidad para técnicas finesse y señuelos pequeños.",
        features: [
          "Blank de carbono sólido de alta sensibilidad",
          "Punta UL/L flexible y precisa",
          "Peso ultraliviano y equilibrado",
          "Anillas SIC resistentes",
          "Acabados premium",
        ],
      },


    },
  },
  // ===== FISHING EQUIPMENT =====
  {
    id: "gn-fishing-eq-006",
    title: "Alicates de Pesca Multifunción con Cortador de Línea",
    price: 7.30,
    category: "Fishing Equipment",
    images: [
      "/assets/images/products/gn-fishing-eq-006/blue/image.webp"
    ],
    description:
      "Herramienta compacta y multifunción diseñada para cortar línea, remover anzuelos y manipular peces con seguridad. Ideal para pesca en agua dulce y salada.",
    features: [
      "Cortador de línea integrado",
      "Punta dentada para extracción profunda de anzuelos",
      "Sistema de bloqueo de seguridad",
      "Mandíbula con resorte asistido",
      "Mango ergonómico antideslizante",
    ],
    translations: {
      en: {
        title: "Multi-Function Fishing Pliers with Line Cutter",
        description:
          "Compact multi-tool for cutting line, removing hooks, and handling fish safely. Ideal for fresh and saltwater fishing.",
        features: [
          "Integrated line cutter",
          "Serrated tip for deep hook removal",
          "Safety lock system",
          "Spring-assisted jaw",
          "Non-slip ergonomic grip",
        ],
      },
      es: {
        title: "Alicates de Pesca Multifunción con Cortador de Línea",
        description:
          "Herramienta compacta y multifunción diseñada para cortar línea, remover anzuelos y manipular peces con seguridad. Ideal para pesca en agua dulce y salada.",
        features: [
          "Cortador de línea integrado",
          "Punta dentada para extracción profunda de anzuelos",
          "Sistema de bloqueo de seguridad",
          "Mandíbula con resorte asistido",
          "Mango ergonómico antideslizante",
        ],
      },


    },
  },
  {
    id: "gn-fishing-eq-007",
    title: "BEARKING BKT Carrete Giratorio Spinning",
    price: 40.00,
    category: "Fishing Equipment",
    images: [
      "/assets/images/products/gn-fishing-eq-007/2000/featured.webp"
    ],
    description:
      "Carrete giratorio robusto y potente, diseñado para spinning en agua dulce y salada. Destaca por su suavidad, durabilidad y gran capacidad de arrastre.",
    features: [
      "Arrastre máximo hasta 18 kg",
      "11 rodamientos de acero inoxidable",
      "Relación de transmisión 5.2:1",
      "Cuerpo metálico resistente al agua",
      "Bobina de aluminio mecanizado",
    ],
    translations: {
      en: {
        title: "BEARKING BKT Spinning Reel",
        description:
          "Robust spinning reel designed for freshwater and saltwater fishing. Smooth, durable, and with strong drag capacity.",
        features: [
          "Max drag up to 18 kg",
          "11 stainless steel bearings",
          "5.2:1 gear ratio",
          "Water-resistant metal body",
          "Machined aluminum spool",
        ],
      },
      es: {
        title: "BEARKING BKT Carrete Giratorio Spinning",
        description:
          "Carrete giratorio robusto y potente, diseñado para spinning en agua dulce y salada. Destaca por su suavidad, durabilidad y gran capacidad de arrastre.",
        features: [
          "Arrastre máximo hasta 18 kg",
          "11 rodamientos de acero inoxidable",
          "Relación de transmisión 5.2:1",
          "Cuerpo metálico resistente al agua",
          "Bobina de aluminio mecanizado",
        ],
      },


    },
    variants: {
      type: "series",
      label: "Capacidad del Carrete",
      default: "1000",
      options: [
        { value: "1000", label: "Serie 1000", priceModifier: 0 },
        { value: "2000", label: "Serie 2000", priceModifier: 2 },
        { value: "3000", label: "Serie 3000", priceModifier: 4 },
        { value: "4000", label: "Serie 4000", priceModifier: 6 },
        { value: "5000", label: "Serie 5000", priceModifier: 8 },
      ],
    },
  },
  // ===== SKI & SNOWBOARD =====
  {
    id: "gn-ski-snow-001",
    title: "KAPVOE Gafas de Esquí Fotocromáticas para Outdoor",
    price: 69.90,
    category: "Ski & Snow Equipment",
    images: [
      "/assets/images/products/gn-ski-snow-001/model-1/image.webp"
    ],
    description:
      "Gafas de esquí KAPVOE con lentes fotocromáticas, protección UV400 y diseño antivaho, ideales para esquí y snowboard en condiciones de luz variables.",
    features: [
      "Lentes fotocromáticas",
      "Protección UV400",
      "Tratamiento antivaho",
      "Diseño outdoor",
    ],
    translations: {
      en: {
        title: "KAPVOE Photochromic Ski Goggles for Outdoor",
        description:
          "KAPVOE ski goggles with photochromic lenses, UV400 protection, and anti-fog design, ideal for skiing and snowboarding in changing light.",
        features: [
          "Photochromic lenses",
          "UV400 protection",
          "Anti-fog treatment",
          "Outdoor-ready design",
        ],
      },
      es: {
        title: "KAPVOE Gafas de Esquí Fotocromáticas para Outdoor",
        description:
          "Gafas de esquí KAPVOE con lentes fotocromáticas, protección UV400 y diseño antivaho, ideales para esquí y snowboard en condiciones de luz variables.",
        features: [
          "Lentes fotocromáticas",
          "Protección UV400",
          "Tratamiento antivaho",
          "Diseño outdoor",
        ],
      },


    },
    variants: {
      type: "model",
      label: "Modelo",
      default: "model-1",
      options: [
        { value: "model-1", label: "Modelo 1", priceModifier: 0 },
        { value: "model-2", label: "Modelo 2", priceModifier: 0 },
        { value: "model-3", label: "Modelo 3", priceModifier: 0 },
        { value: "model-4", label: "Modelo 4", priceModifier: 0 },
        { value: "model-5", label: "Modelo 5", priceModifier: 0 },
        { value: "model-6", label: "Modelo 6", priceModifier: 0 },
        { value: "model-7", label: "Modelo 7", priceModifier: 0 },
      ],
    },
  },
  {
    id: "gn-ski-snow-002",
    title: "Parka Militar con Capucha para Hombre – Outdoor & Nieve",
    price: 59.99,
    category: "Ski & Snow Equipment",
    images: [
          "/assets/images/products/gn-ski-snow-002/caqui/image.webp"
    ],
    description:
      "Parka técnica de estilo militar con capucha, diseñada para clima frío, nieve y actividades outdoor. Resistente al viento, térmica y robusta.",
    features: [
      "Abrigo térmico",
      "Capucha integrada",
      "Windproof",
      "Snow ready",
    ],
    translations: {
      en: {
        title: "Military Hooded Parka for Men — Outdoor & Snow",
        description:
          "Military-style technical parka with hood, designed for cold weather, snow, and outdoor use. Wind-resistant, warm, and durable.",
        features: [
          "Thermal insulation",
          "Integrated hood",
          "Windproof",
          "Snow ready",
        ],
      },
      es: {
        title: "Parka Militar con Capucha para Hombre – Outdoor & Nieve",
        description:
          "Parka técnica de estilo militar con capucha, diseñada para clima frío, nieve y actividades outdoor. Resistente al viento, térmica y robusta.",
        features: [
          "Abrigo térmico",
          "Capucha integrada",
          "Windproof",
          "Snow ready",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "negro",
        options: [
          { value: "negro", label: "Negro" },
          { value: "sapphire", label: "Sapphire" },
          { value: "verde-militar", label: "Verde Militar" },
          { value: "rojo", label: "Rojo" },
          { value: "caqui", label: "Caqui" },
        ],
      },
      {
        type: "size",
        label: "Talle",
        default: "eu-s",
        options: [
          { value: "eu-s", label: "EU S", priceModifier: 0 },
          { value: "eu-m", label: "EU M", priceModifier: 5 },
          { value: "eu-l", label: "EU L", priceModifier: 10 },
          { value: "eu-xl", label: "EU XL", priceModifier: 15 },
          { value: "eu-xxl", label: "EU XXL", priceModifier: 20 },
          { value: "eu-3xl", label: "EU 3XL", priceModifier: 25 },
          { value: "eu-4xl", label: "EU 4XL", priceModifier: 30 },
        ],
      },
    ],
  },
  {
    id: "gn-ski-snow-003",
    title: "JNLN Chaqueta de lana impermeable Unisex térmica cortaviento",
    price: 55.59,
    category: "Ski & Snow / Outdoor Apparel",
    images: [
        "/assets/images/products/gn-ski-snow-003/amarillo/image.webp"
    ],
    description:
      "Chaqueta térmica impermeable y cortaviento, pensada para uso outdoor y clima frío con protección real contra nieve y viento.",
    features: [
      "Abrigo térmico",
      "Capucha integrada",
      "Windproof",
      "Snow ready",
    ],
    translations: {
      en: {
        title: "JNLN Waterproof Wool Jacket — Unisex Thermal Windproof",
        description:
          "Thermal waterproof and windproof jacket for outdoor use and cold weather, with real protection against snow and wind.",
        features: [
          "Thermal insulation",
          "Integrated hood",
          "Windproof",
          "Snow ready",
        ],
      },
      es: {
        title: "JNLN Chaqueta de lana impermeable Unisex térmica cortaviento",
        description:
          "Chaqueta térmica impermeable y cortaviento, pensada para uso outdoor y clima frío con protección real contra nieve y viento.",
        features: [
          "Abrigo térmico",
          "Capucha integrada",
          "Windproof",
          "Snow ready",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "negro",
        options: [
          { value: "negro", label: "Negro" },
          { value: "verde", label: "Verde" },
          { value: "marron", label: "Marron" },
          { value: "naranja", label: "Naranja" },
          { value: "amarillo", label: "Amarillo" },
          { value: "blanco", label: "Blanco" },
          { value: "rojo", label: "Rojo" }
        ],
      },
      {
        type: "size",
        label: "Talle",
        default: "s",
        options: [
          { value: "s", label: "S", priceModifier: 0 },
          { value: "m", label: "M", priceModifier: 2 },
          { value: "l", label: "L", priceModifier: 10 },
          { value: "xl", label: "XL", priceModifier: 15 },
          { value: "xxl", label: "XXL", priceModifier: 20 },
          { value: "xxxl", label: "XXXL", priceModifier: 25 },
        ],
      },
    ],
  },
  {
    id: "gn-ski-snow-004",
    title: "Chaqueta de lana de invierno térmica con capucha",
    price: 40.90,
    category: "Ski & Snow / Outdoor Apparel",
    images: [
        "/assets/images/products/gn-ski-snow-004/caqui/image.webp"
    ],
    description:
      "Chaqueta térmica de lana con capucha, diseñada para invierno, outdoor y nieve. Abrigo suave con protección contra frío y viento.",
    features: [
      "Abrigo térmico",
      "Capucha integrada",
      "Windproof",
      "Snow ready",
    ],
    translations: {
      en: {
        title: "Thermal Winter Wool Jacket with Hood",
        description:
          "Thermal wool jacket with hood, designed for winter, outdoor use, and snow. Soft warmth with protection against cold and wind.",
        features: [
          "Thermal insulation",
          "Integrated hood",
          "Windproof",
          "Snow ready",
        ],
      },
      es: {
        title: "Chaqueta de lana de invierno térmica con capucha",
        description:
          "Chaqueta térmica de lana con capucha, diseñada para invierno, outdoor y nieve. Abrigo suave con protección contra frío y viento.",
        features: [
          "Abrigo térmico",
          "Capucha integrada",
          "Windproof",
          "Snow ready",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "negro",
        options: [
          { value: "negro", label: "Negro" },
          { value: "gris", label: "Gris" },
          { value: "azul-cielo", label: "Azul cielo" },
          { value: "rojo", label: "Rojo" },
          { value: "caqui", label: "Caqui" },
        ],
      },
      {
        type: "size",
        label: "Talle",
        default: "s",
        options: [
          { value: "s", label: "S", priceModifier: 0 },
          { value: "m", label: "M", priceModifier: 5 },
          { value: "l", label: "L", priceModifier: 10 },
          { value: "xl", label: "XL", priceModifier: 15 },
          { value: "xxl", label: "XXL", priceModifier: 20 },
          { value: "xxxl", label: "XXXL", priceModifier: 25 },
        ],
      },
    ],
  },
  {
    id: "gn-ski-snow-005",
    title: "Chaqueta de lana de invierno",
    price: 38.90,
    category: "Ski / Snow / Outdoor",
    images: [
          "/assets/images/products/gn-ski-snow-005/verde/image.webp"
    ],
    description:
      "Chaqueta de lana térmica para invierno, pensada para outdoor y nieve con abrigo y confort.",
    features: [
      "Abrigo térmico",
      "Capucha integrada",
      "Windproof",
      "Snow ready",
    ],
    translations: {
      en: {
        title: "Winter Wool Jacket",
        description:
          "Thermal wool jacket for winter, designed for outdoor use and snow with warmth and comfort.",
        features: [
          "Thermal insulation",
          "Integrated hood",
          "Windproof",
          "Snow ready",
        ],
      },
      es: {
        title: "Chaqueta de lana de invierno",
        description:
          "Chaqueta de lana térmica para invierno, pensada para outdoor y nieve con abrigo y confort.",
        features: [
          "Abrigo térmico",
          "Capucha integrada",
          "Windproof",
          "Snow ready",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "negro",
        options: [
          { value: "negro", label: "Negro" },
          { value: "azul-cielo", label: "Azul cielo" },
          { value: "verde", label: "Verde" },
          { value: "caqui", label: "Caqui" },
        ],
      },
      {
        type: "size",
        label: "Talle",
        default: "s",
        options: [
          { value: "s", label: "S", priceModifier: 0 },
          { value: "m", label: "M", priceModifier: 0 },
          { value: "l", label: "L", priceModifier: 0 },
          { value: "xl", label: "XL", priceModifier: 0 },
          { value: "xxl", label: "XXL", priceModifier: 0 },
        ],
      },
    ],
  },
  // ===== CYCLING =====
  {
    id: "gn-cycling-010",
    title: "Kapvoe UV400 gafas de sol para ciclismo MTB",
    price: 39.90,
    category: "Cycling Equipment",
    images: [
      "/assets/images/products/gn-cycling-010/model-01/image.webp",
    ],
    description:
      "Gafas deportivas UV400 para ciclismo MTB y ruta, lentes TR90 ultraligeros, ideales para outdoor, senderismo y ciclismo de carretera.",
    features: [
      "Protección UV400",
      "Montura TR90 ultraligera",
      "Uso outdoor y ciclismo",
    ],
    translations: {
      en: {
        title: "Kapvoe UV400 Cycling Sunglasses for MTB",
        description:
          "UV400 sports glasses for MTB and road cycling with ultralight TR90 frame, ideal for outdoor and road use.",
        features: [
          "UV400 protection",
          "Ultralight TR90 frame",
          "Outdoor and cycling use",
        ],
      },
      es: {
        title: "Kapvoe UV400 gafas de sol para ciclismo MTB",
        description:
          "Gafas deportivas UV400 para ciclismo MTB y ruta, lentes TR90 ultraligeros, ideales para outdoor, senderismo y ciclismo de carretera.",
        features: [
          "Protección UV400",
          "Montura TR90 ultraligera",
          "Uso outdoor y ciclismo",
        ],
      },


    },
    variants: {
      type: "model",
      label: "Modelo",
      default: "model-01",
      options: [
        { value: "model-01", label: "Modelo 1", priceModifier: 0 },
        { value: "model-02", label: "Modelo 2", priceModifier: 0 },
        { value: "model-03", label: "Modelo 3", priceModifier: 0 },
        { value: "model-04", label: "Modelo 4", priceModifier: 0 },
        { value: "model-05", label: "Modelo 5", priceModifier: 0 },
        { value: "model-06", label: "Modelo 6", priceModifier: 0 },
        { value: "model-07", label: "Modelo 7", priceModifier: 0 },
        { value: "model-08", label: "Modelo 8", priceModifier: 0 },
        { value: "model-09", label: "Modelo 9", priceModifier: 0 },
        { value: "model-10", label: "Modelo 10", priceModifier: 0 },
        { value: "model-11", label: "Modelo 11", priceModifier: 0 },
        { value: "model-12", label: "Modelo 12", priceModifier: 0 },
      ],
    },
  },
  {
    id: "gn-cycling-011",
    title: "Kapvoe gafas de sol fotocromáticas para ciclismo (UV400)",
    price: 49.90,
    category: "Cycling Equipment",
    images: [
      "/assets/images/products/gn-cycling-011/model-01/image.webp"
    ],
    description:
      "Gafas de sol fotocromáticas UV400 para ciclismo, con ajuste cómodo y lentes adaptativas para uso outdoor.",
    features: [
      "Lente fotocromática",
      "Protección UV400",
      "Montura ligera",
    ],
    translations: {
      en: {
        title: "Kapvoe Photochromic Cycling Sunglasses (UV400)",
        description:
          "UV400 photochromic sunglasses for cycling with comfortable fit and adaptive lenses for outdoor use.",
        features: [
          "Photochromic lens",
          "UV400 protection",
          "Lightweight frame",
        ],
      },
      es: {
        title: "Kapvoe gafas de sol fotocromáticas para ciclismo (UV400)",
        description:
          "Gafas de sol fotocromáticas UV400 para ciclismo, con ajuste cómodo y lentes adaptativas para uso outdoor.",
        features: [
          "Lente fotocromática",
          "Protección UV400",
          "Montura ligera",
        ],
      },


    },
    variants: {
      type: "model",
      label: "Modelo",
      default: "model-01",
      options: [
        { value: "model-01", label: "Modelo 1", priceModifier: 0 },
        { value: "model-02", label: "Modelo 2", priceModifier: 0 },
        { value: "model-03", label: "Modelo 3", priceModifier: 0 },
        { value: "model-04", label: "Modelo 4", priceModifier: 0 },
        { value: "model-05", label: "Modelo 5", priceModifier: 0 },
        { value: "model-06", label: "Modelo 6", priceModifier: 0 },
        { value: "model-07", label: "Modelo 7", priceModifier: 0 },
        { value: "model-08", label: "Modelo 8", priceModifier: 0 },
        { value: "model-09", label: "Modelo 9", priceModifier: 0 }
      ],
    },
  },
  {
    id: "gn-cycling-012",
    title: "ROCKBROS Mascarilla Facial Térmica de Invierno",
    price: 6.55,
    category: "Cycling Equipment",
    images: [
      "/assets/images/products/gn-cycling-012/image.webp",
    ],
    description:
      "Mascarilla facial térmica para invierno, uso outdoor y ciclismo con protección contra frío y viento.",
    features: [
      "Protección contra frío",
      "Talla única",
      "Uso outdoor",
    ],
    translations: {
      en: {
        title: "ROCKBROS Winter Thermal Face Mask",
        description:
          "Thermal winter face mask for outdoor and cycling use with protection against cold and wind.",
        features: [
          "Cold protection",
          "One size",
          "Outdoor use",
        ],
      },
      es: {
        title: "ROCKBROS Mascarilla Facial Térmica de Invierno",
        description:
          "Mascarilla facial térmica para invierno, uso outdoor y ciclismo con protección contra frío y viento.",
        features: [
          "Protección contra frío",
          "Talla única",
          "Uso outdoor",
        ],
      },


    },
  },
  {
    id: "gn-cycling-013",
    title: "ROCKBROS Máscara Polar Térmica para Ciclismo",
    price: 7.99,
    category: "Cycling Equipment",
    images: [
      "/assets/images/products/gn-cycling-013/image.webp",
    ],
    description:
      "Máscara polar térmica para ciclismo y outdoor, talla única, color negro (YDWB001).",
    features: [
      "Talla única",
      "Color negro",
      "Uso ciclismo / outdoor",
    ],
    translations: {
      en: {
        title: "ROCKBROS Thermal Fleece Cycling Mask",
        description:
          "Thermal fleece mask for cycling and outdoor use, one size, black color (YDWB001).",
        features: [
          "One size",
          "Black color",
          "Cycling / outdoor use",
        ],
      },
      es: {
        title: "ROCKBROS Máscara Polar Térmica para Ciclismo",
        description:
          "Máscara polar térmica para ciclismo y outdoor, talla única, color negro (YDWB001).",
        features: [
          "Talla única",
          "Color negro",
          "Uso ciclismo / outdoor",
        ],
      },


    },
  },
  {
    id: "gn-cycling-014",
    title: "ROCKBROS Guantes de Ciclismo Medio Dedo Antideslizantes",
    price: 10.99,
    category: "Cycling Equipment",
    images: [
      "/assets/images/products/gn-cycling-014/rojo/image.webp",
    ],
    description:
      "Guantes de ciclismo medio dedo para verano, antideslizantes, ideales para MTB y ruta.",
    features: [
      "Medio dedo",
      "Antideslizantes",
      "Uso MTB / ruta",
    ],
    translations: {
      en: {
        title: "ROCKBROS Half-Finger Anti-Slip Cycling Gloves",
        description:
          "Half-finger cycling gloves for summer, anti-slip, ideal for MTB and road rides.",
        features: [
          "Half-finger design",
          "Anti-slip grip",
          "MTB / road use",
        ],
      },
      es: {
        title: "ROCKBROS Guantes de Ciclismo Medio Dedo Antideslizantes",
        description:
          "Guantes de ciclismo medio dedo para verano, antideslizantes, ideales para MTB y ruta.",
        features: [
          "Medio dedo",
          "Antideslizantes",
          "Uso MTB / ruta",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "negro",
        options: [
          { value: "rojo", label: "Rojo" },
          { value: "negro", label: "Negro" },
          { value: "azul", label: "Azul" },
          { value: "celeste", label: "Celeste" },
        ],
      },
      {
        type: "size",
        label: "Talle",
        default: "s",
        options: [
          { value: "s", label: "S", priceModifier: 0 },
          { value: "m", label: "M", priceModifier: 0 },
          { value: "l", label: "L", priceModifier: 0 },
          { value: "xl", label: "XL", priceModifier: 0 },
          { value: "xxl", label: "XXL", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-cycling-015",
    title: "Luz Trasera de Bicicleta ROCKBROS USB – IPX6 / IPX7",
    price: 14.99,
    category: "Cycling",
    images: [
          "/assets/images/products/gn-cycling-015/image.webp",
    ],
    description:
      "Luz trasera compacta e impermeable para ciclismo nocturno y lluvia.",
    features: [
      "Alta visibilidad",
      "Varios modos de iluminación",
      "Resistente al agua",
      "Compacta",
      "Recargable USB",
    ],
    translations: {
      en: {
        title: "ROCKBROS USB Bike Rear Light — IPX6 / IPX7",
        description:
          "Compact waterproof rear light for night cycling and rainy conditions.",
        features: [
          "High visibility",
          "Multiple light modes",
          "Water resistant",
          "Compact",
          "USB rechargeable",
        ],
      },
      es: {
        title: "Luz Trasera de Bicicleta ROCKBROS USB – IPX6 / IPX7",
        description:
          "Luz trasera compacta e impermeable para ciclismo nocturno y lluvia.",
        features: [
          "Alta visibilidad",
          "Varios modos de iluminación",
          "Resistente al agua",
          "Compacta",
          "Recargable USB",
        ],
      },


    },
  },
  {
    id: "gn-cycling-016",
    title: "Luz Trasera ROCKBROS con Sensor de Freno Inteligente (USB-C)",
    price: 16.99,
    category: "Cycling",
    images: [
          "/assets/images/products/gn-cycling-016/image.webp",
    ],
    description:
      "Luz trasera inteligente con sensor de frenado automático para máxima seguridad.",
    features: [
      "Sensor de frenado automático",
      "Incremento de intensidad al frenar",
      "Cuerpo de aluminio",
      "Impermeable",
      "Recarga USB-C",
    ],
    translations: {
      en: {
        title: "ROCKBROS Rear Light with Smart Brake Sensor (USB-C)",
        description:
          "Smart rear light with automatic braking sensor for maximum safety.",
        features: [
          "Automatic braking sensor",
          "Boosts brightness when braking",
          "Aluminum body",
          "Waterproof",
          "USB-C recharge",
        ],
      },
      es: {
        title: "Luz Trasera ROCKBROS con Sensor de Freno Inteligente (USB-C)",
        description:
          "Luz trasera inteligente con sensor de frenado automático para máxima seguridad.",
        features: [
          "Sensor de frenado automático",
          "Incremento de intensidad al frenar",
          "Cuerpo de aluminio",
          "Impermeable",
          "Recarga USB-C",
        ],
      },


    },
  },
  {
    id: "gn-cycling-eq-001",
    title: "ROCKBROS Mini Compresor Eléctrico 150 PSI",
    price: 45.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-eq-001/image.webp"
    ],
    description:
      "Mini compresor eléctrico portátil para bicicleta con presión digital de hasta 150 PSI.",
    features: [
      "Pantalla digital LED",
      "Presión hasta 150 PSI",
      "Recargable por USB",
      "Compacto y portátil",
      "Compatible con bicicletas, motos y balones",
    ],
    translations: {
      en: {
        title: "ROCKBROS Mini Electric Compressor 150 PSI",
        description:
          "Portable electric mini compressor for bikes with digital pressure up to 150 PSI.",
        features: [
          "LED digital display",
          "Up to 150 PSI pressure",
          "USB rechargeable",
          "Compact and portable",
          "Compatible with bikes, motorcycles, and balls",
        ],
      },
      es: {
        title: "ROCKBROS Mini Compresor Eléctrico 150 PSI",
        description:
          "Mini compresor eléctrico portátil para bicicleta con presión digital de hasta 150 PSI.",
        features: [
          "Pantalla digital LED",
          "Presión hasta 150 PSI",
          "Recargable por USB",
          "Compacto y portátil",
          "Compatible con bicicletas, motos y balones",
        ],
      },


    },
  },
  {
    id: "gn-cycling-clothing-002",
    title: "ROCKBROS Pantalón de Ciclismo Invierno Acolchado 3D",
    price: 41.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-clothing-002/image.webp"
    ],
    description:
      "Pantalón térmico de ciclismo con acolchado 3D para invierno.",
    features: [
      "Acolchado 3D",
      "Térmico para invierno",
      "Diseño ergonómico",
      "Ideal para MTB y ruta",
    ],
    translations: {
      en: {
        title: "ROCKBROS Winter Cycling Pants with 3D Padding",
        description: "Thermal cycling pants with 3D padding for winter.",
        features: [
          "3D padding",
          "Thermal for winter",
          "Ergonomic design",
          "Ideal for MTB and road",
        ],
      },
      es: {
        title: "ROCKBROS Pantalón de Ciclismo Invierno Acolchado 3D",
        description:
          "Pantalón térmico de ciclismo con acolchado 3D para invierno.",
        features: [
          "Acolchado 3D",
          "Térmico para invierno",
          "Diseño ergonómico",
          "Ideal para MTB y ruta",
        ],
      },


    },
    variants: {
      type: "size",
      label: "Tamaño",
      default: "M",
      options: [
        { value: "XS", label: "XS" },
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "L", label: "L" },
        { value: "XL", label: "XL" },
        { value: "XXL", label: "XXL" },
        { value: "XXXL", label: "XXXL" },
      ],
    },
  },
  {
    id: "gn-cycling-jacket-003",
    title: "ROCKBROS Chaqueta Térmica de Ciclismo Invierno",
    price: 60.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-jacket-003/image.webp"
    ],
    description:
      "Chaqueta térmica cortaviento para ciclismo en invierno.",
    features: [
      "Cortaviento",
      "Térmica",
      "Transpirable",
      "Diseño deportivo",
    ],
    translations: {
      en: {
        title: "ROCKBROS Winter Thermal Cycling Jacket",
        description: "Thermal windproof jacket for winter cycling.",
        features: [
          "Windproof",
          "Thermal",
          "Breathable",
          "Sport design",
        ],
      },
      es: {
        title: "ROCKBROS Chaqueta Térmica de Ciclismo Invierno",
        description: "Chaqueta térmica cortaviento para ciclismo en invierno.",
        features: [
          "Cortaviento",
          "Térmica",
          "Transpirable",
          "Diseño deportivo",
        ],
      },


    },
    variants: {
      type: "size",
      label: "Tamaño",
      default: "M",
      options: [
        { value: "XS", label: "XS" },
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "L", label: "L" },
        { value: "XL", label: "XL" },
        { value: "XXL", label: "XXL" },
        { value: "XXXL", label: "XXXL" },
      ],
    },
  },
  {
    id: "gn-cycling-shoes-001",
    title: "Performance Cycling Shoes — Road & MTB",
    price: 49.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-shoes-001/cycling-MTB-featured.webp"
    ],
    description:
      "Precision-built cycling shoes designed for long rides, efficient power transfer, and all-day comfort across road and off-road disciplines.",
    shortDescription:
      "Precision-built cycling shoes for long rides, efficient power transfer, and all-day comfort on road and trail.",
    longDescription: [
      "Designed for cyclists who value efficiency and clean design, these performance cycling shoes combine a lightweight structure with a rigid sole for optimal power transfer.",
      "Breathable perforated uppers keep airflow constant, while the secure closure system ensures a precise fit on every ride.",
      "Equally suited for road cycling and mountain trails, this is a versatile, minimal shoe built for serious riders.",
    ],
    features: [
      "Lightweight, breathable perforated upper", 
      "Rigid sole for efficient power transfer",
      "Secure dual-dial closure system",
      "Compatible with road and MTB setups",
      "Designed for long-distance comfort",
    ],
    translations: {
      es: {
        title: "Zapatillas de Ciclismo de Alto Rendimiento — Ruta y MTB",
        description:
          "Zapatillas de ciclismo diseñadas para maximizar la transferencia de potencia, la comodidad y el control en carretera y montaña.",
        shortDescription:
          "Zapatillas de ciclismo para potencia eficiente, control estable y confort en ruta y MTB.",
        longDescription: [
          "Estas zapatillas de ciclismo de alto rendimiento están pensadas para ciclistas que priorizan la eficiencia, la comodidad y el diseño limpio.",
          "Su estructura ligera y suela rígida garantizan una transferencia de potencia óptima, mientras que el upper perforado permite una ventilación constante durante recorridos largos.",
          "Ideales tanto para ciclismo de carretera como MTB, ofrecen un ajuste preciso y estable en cualquier terreno.",
        ],
        features: [
          "Upper perforado, ligero y transpirable",
          "Suela rígida para máxima eficiencia",
          "Sistema de cierre de ajuste preciso",
          "Compatibles con configuraciones Road y MTB",
          "Comodidad pensada para largas distancias",
        ],
      },


    },
    variants: [
      {
        type: "model",
        label: "Modelo",
        default: "road-white",
        options: [
          { value: "road-white", label: "White Road", priceModifier: 0 },
          { value: "mtb-white", label: "White MTB", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "39", label: "39", priceModifier: 0 },
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-cycling-shoes-performance-001",
    title: "Performance Cycling Shoes",
    price: 39.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-shoes-performance-001/gn-cycling-shoes-performance-01.webp"
    ],
    description:
      "Precision-built cycling shoes designed for speed, efficiency, and long-distance comfort on road and training rides. Free shipping included.",
    shortDescription:
      "Precision-built cycling shoes designed for speed, efficiency, and long-distance comfort on road and training rides.",
    longDescription: [
      "These performance cycling shoes are engineered for riders who value power transfer, clean aesthetics, and reliable comfort.",
      "The perforated upper enhances breathability, while the rigid sole ensures efficient energy transfer with every pedal stroke.",
      "Designed for speed-focused cycling, they offer a secure fit, balanced stiffness, and a minimalist design language suitable for both training and competition.",
    ],
    features: [
      "Lightweight perforated upper for airflow",
      "Rigid sole for efficient power transfer",
      "Secure dial-based closure system",
      "Road-oriented performance fit",
      "Clean, minimalist design",
    ],
    translations: {
      es: {
        title: "Zapatillas de Ciclismo de Alto Rendimiento",
        description:
          "Zapatillas de ciclismo diseñadas para velocidad, eficiencia y comodidad en recorridos largos. Envío gratis incluido.",
        shortDescription:
          "Zapatillas de ciclismo diseñadas para velocidad, eficiencia y comodidad en recorridos largos.",
        longDescription: [
          "Estas zapatillas de ciclismo de alto rendimiento están pensadas para ciclistas que priorizan la transferencia de potencia, la ventilación y un diseño limpio.",
          "El upper perforado mejora la transpirabilidad, mientras que la suela rígida optimiza cada pedalada.",
          "Ideales para entrenamientos intensos y ciclismo de carretera, ofrecen ajuste seguro y comodidad constante.",
        ],
        features: [
          "Upper perforado y transpirable",
          "Suela rígida para máxima eficiencia",
          "Sistema de cierre preciso",
          "Ajuste orientado a carretera",
          "Diseño minimalista",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "red", label: "Red", priceModifier: 0 },
          { value: "white", label: "White", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "36", label: "36", priceModifier: 0 },
          { value: "37", label: "37", priceModifier: 0 },
          { value: "38", label: "38", priceModifier: 0 },
          { value: "39", label: "39", priceModifier: 0 },
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
          { value: "46", label: "46", priceModifier: 0 },
          { value: "47", label: "47", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-cycling-shoes-002",
    title: "Performance Cycling Shoes",
    price: 35.59,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-shoes-002/gn-cycling-shoes-1.webp"
    ],
    description:
      "Versatile cycling shoes designed for efficient power transfer, breathability, and long-distance comfort. Free shipping included.",
    shortDescription:
      "Versatile cycling shoes designed for efficient power transfer, breathability, and long-distance comfort.",
    longDescription: [
      "These cycling shoes are built for riders who seek performance, comfort, and visual restraint.",
      "The ventilated upper promotes airflow during intense rides, while the stiff sole supports efficient pedaling across road and training sessions.",
      "Their balanced construction makes them suitable for both daily training and longer endurance rides, maintaining comfort without sacrificing responsiveness.",
    ],
    features: [
      "Breathable perforated upper",
      "Efficient power-transfer sole",
      "Secure and precise closure system",
      "Comfortable performance fit",
      "Clean, modern cycling design",
    ],
    translations: {
      es: {
        title: "Zapatillas de Ciclismo de Rendimiento",
        description:
          "Zapatillas de ciclismo versátiles diseñadas para eficiencia, ventilación y comodidad prolongada. Envío gratis incluido.",
        shortDescription:
          "Zapatillas de ciclismo versátiles diseñadas para eficiencia, ventilación y comodidad prolongada.",
        longDescription: [
          "Estas zapatillas están pensadas para ciclistas que buscan rendimiento equilibrado y comodidad.",
          "Su upper ventilado favorece la transpiración, mientras que la suela rígida optimiza la transferencia de potencia en cada salida.",
          "Ideales tanto para entrenamientos como para recorridos más largos.",
        ],
        features: [
          "Upper transpirable y perforado",
          "Suela rígida para pedaleo eficiente",
          "Sistema de ajuste seguro",
          "Ajuste cómodo orientado al rendimiento",
          "Diseño limpio y moderno",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "white", label: "White", priceModifier: 0 },
          { value: "red", label: "Red", priceModifier: 0 },
          { value: "blue", label: "Blue", priceModifier: 0 },
          { value: "green", label: "Green", priceModifier: 0 },
          { value: "special", label: "Special", priceModifier: 0 },
          { value: "black-green", label: "Black/Green", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "36", label: "36", priceModifier: 0 },
          { value: "37", label: "37", priceModifier: 0 },
          { value: "38", label: "38", priceModifier: 0 },
          { value: "39", label: "39", priceModifier: 0 },
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
          { value: "46", label: "46", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-mtb-shoes-001",
    title: "Mountain Bike Cycling Shoes",
    price: 79.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-mtb-shoes-001/image.webp"
    ],
    description:
      "Durable mountain bike shoes designed for control, stability, and confidence across technical terrain. Free shipping included.",
    shortDescription:
      "Durable mountain bike shoes designed for control, stability, and confidence across technical terrain.",
    longDescription: [
      "These mountain bike cycling shoes are built to perform in challenging conditions.",
      "The reinforced upper provides durability and protection, while the grippy sole ensures stability whether you’re riding flat pedals or SPD systems.",
      "Designed for trail, enduro, and all-mountain riding, they balance pedaling efficiency with off-bike traction.",
    ],
    features: [
      "Flat and SPD-compatible options",
      "High-grip outsole for technical terrain",
      "Reinforced upper for durability",
      "Secure dial-based fit system",
      "Stable and confident ride feel",
    ],
    translations: {
      es: {
        title: "Zapatillas de Ciclismo MTB",
        description:
          "Zapatillas de montaña diseñadas para control, estabilidad y confianza en terrenos técnicos. Envío gratis incluido.",
        shortDescription:
          "Zapatillas de montaña diseñadas para control, estabilidad y confianza en terrenos técnicos.",
        longDescription: [
          "Estas zapatillas de ciclismo de montaña están pensadas para condiciones exigentes.",
          "Su upper reforzado ofrece durabilidad y protección, mientras que la suela proporciona un agarre seguro tanto en pedales planos como en sistemas SPD.",
          "Ideales para trail, enduro y all-mountain.",
        ],
        features: [
          "Opciones Flat y SPD",
          "Suela de alto agarre",
          "Upper reforzado y resistente",
          "Sistema de ajuste preciso",
          "Sensación de estabilidad y control",
        ],
      },


    },
    variants: [
      {
        type: "model",
        label: "Modelo",
        default: "flat-black-gum",
        options: [
          { value: "flat-black-gum", label: "Flat Black Gum", priceModifier: 0 },
          { value: "flat-black", label: "Flat Black", priceModifier: 0 },
          { value: "flat-black-white", label: "Flat Black White", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "37", label: "37", priceModifier: 0 },
          { value: "38", label: "38", priceModifier: 0 },
          { value: "39", label: "39", priceModifier: 0 },
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
          { value: "46", label: "46", priceModifier: 0 },
          { value: "47", label: "47", priceModifier: 0 },
          { value: "48", label: "48", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-cycling-clothes-001",
    title: "Thermal Cycling Jacket – All-Season Performance Layer",
    price: 37.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-clothes-001/thermal-cycling-jacket.webp"
    ],
    description:
      "A minimalist thermal cycling jacket designed for cold rides and long-distance performance. Free shipping included.",
    shortDescription:
      "Minimalist thermal cycling jacket for cold rides and long-distance performance.",
    longDescription: [
      "Light insulation, breathable fabric, and a close-to-body fit for maximum efficiency on the bike.",
      "Built for riders who value function, silence, and durability over trends.",
    ],
    features: [
      "Thermal insulation for cold-weather rides",
      "Breathable fabric for moisture control",
      "Close fit optimized for cycling posture",
      "Lightweight and packable",
      "Reflective details for low-light visibility",
    ],
    freeShipping: true,
    translations: {
      es: {
        title: "Chaqueta Térmica de Ciclismo – Capa de Rendimiento Todo el Año",
        description:
          "Chaqueta térmica de ciclismo diseñada para rutas frías y rendimiento prolongado. Envío gratis incluido.",
        shortDescription:
          "Chaqueta térmica para rutas frías y rendimiento prolongado.",
        longDescription: [
          "Aislamiento ligero, tejido transpirable y ajuste preciso para una experiencia eficiente sobre la bicicleta.",
          "Pensada para ciclistas que priorizan funcionalidad, sobriedad y durabilidad.",
        ],
        features: [
          "Aislamiento térmico para salidas en frío",
          "Tejido transpirable para control de humedad",
          "Ajuste ceñido optimizado para postura de ciclismo",
          "Ligera y fácil de guardar",
          "Detalles reflectantes para baja visibilidad",
        ],
      },


    },
    variants: {
      type: "size",
      label: "Tamaño",
      default: "M",
      options: [
        { value: "S", label: "S", priceModifier: 0 },
        { value: "M", label: "M", priceModifier: 0 },
        { value: "L", label: "L", priceModifier: 0 },
        { value: "XL", label: "XL", priceModifier: 0 },
        { value: "XXL", label: "XXL", priceModifier: 0 },
        { value: "3XL", label: "3XL", priceModifier: 0 },
      ],
    },
  },
  {
    id: "gn-cycling-clothes-002",
    title: "Thermal Cycling Jacket – Long-Ride Weather Layer",
    price: 47.99,
    category: "Cycling",
    images: [
      "/assets/images/products/gn-cycling-clothes-002/thermal-cycling-jacket.webp"
    ],
    description:
      "Quiet protection for long rides in cold, shifting conditions.",
    shortDescription:
      "Technical outer layer for cold rides with breathable warmth and a clean, close fit.",
    longDescription: [
      "Light insulation and a breathable shell balance warmth and airflow across long distances in variable weather.",
      "Technical details: articulated sleeves, bonded cuffs, and a cycling-focused silhouette that packs easily.",
      "Care: machine wash cold, line dry. Avoid softeners and high heat.",
      "International sizing: choose your usual size for a close fit.",
      "Free shipping included.",
    ],
    features: [
      "Thermal insulation for cold-weather rides",
      "Breathable fabric for moisture control",
      "Close fit optimized for cycling posture",
      "International sizing with a true-to-size fit",
      "Reflective details for low-light visibility",
    ],
    freeShipping: true,
    translations: {
      es: {
        title: "Chaqueta Térmica de Ciclismo – Capa para Rutas Largas",
        description:
          "Protección silenciosa para rutas largas en clima frío y cambiante.",
        shortDescription:
          "Capa técnica para rutas frías con abrigo ligero y ajuste moderno.",
        longDescription: [
          "Aislamiento ligero y tejido transpirable equilibran calor y ventilación en rutas largas y clima variable.",
          "Detalles técnicos: mangas articuladas, puños sellados y un ajuste que se guarda fácil.",
          "Cuidado: lavar en frío, secar al aire. Evitar suavizantes y calor alto.",
          "Talles internacionales: elegí tu talle habitual para un calce ceñido.",
          "Envío gratis incluido.",
        ],
        features: [
          "Aislamiento térmico para salidas frías",
          "Tejido transpirable para control de humedad",
          "Ajuste ceñido optimizado para postura de ciclismo",
          "Talles internacionales con calce real",
          "Detalles reflectantes para baja visibilidad",
        ],
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "grey",
        options: [
          { value: "orange", label: "Orange", priceModifier: 0 },
          { value: "grey", label: "Grey", priceModifier: 0 },
          { value: "green", label: "Green", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "M",
        options: [
          { value: "S", label: "S", priceModifier: 0 },
          { value: "M", label: "M", priceModifier: 0 },
          { value: "L", label: "L", priceModifier: 0 },
          { value: "XL", label: "XL", priceModifier: 0 },
          { value: "XXL", label: "XXL", priceModifier: 0 },
          { value: "3XL", label: "3XL", priceModifier: 0 },
          { value: "4XL", label: "4XL", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-ski-snow-jacket-001",
    slug: "gn-ski-snow-jacket-001",
    title: "Alpine Shell Jacket — Quiet Winter Layer",
    price: 69.99,
    category: "Mountain & Snow",
    images: [
      "/assets/images/products/gn-ski-snow-jacket-001/alpine-shell-jacket-4.webp"
    ],
    description:
      "A quiet winter layer built for controlled movement on cold mountain days.",
    shortDescription:
      "Protective shell with breathable warmth and a clean silhouette for long days in snow.",
    longDescription: [
      "Built for winter travel with a calm, technical feel, this jacket balances protection and mobility without visual noise.",
      "Technical details: articulated patterning, storm-ready cuffs, and a streamlined hood for layered use.",
      "Care: machine wash cold, line dry. Avoid softeners and high heat.",
      "Free shipping included.",
    ],
    features: [
      "Weather-ready shell for cold mountain rides",
      "Breathable warmth with a quiet finish",
      "Articulated fit for movement",
      "Lightweight layering profile",
      "Reflective accents for low light",
    ],
    freeShipping: true,
    translations: {
      en: {
        title: "Alpine Shell Jacket — Quiet Winter Layer",
        description:
          "A quiet winter layer built for controlled movement on cold mountain days.",
        shortDescription:
          "Protective shell with breathable warmth and a clean silhouette for long days in snow.",
        longDescription: [
          "Built for winter travel with a calm, technical feel, this jacket balances protection and mobility without visual noise.",
          "Technical details: articulated patterning, storm-ready cuffs, and a streamlined hood for layered use.",
          "Care: machine wash cold, line dry. Avoid softeners and high heat.",
          "Free shipping included.",
        ],
        features: [
          "Weather-ready shell for cold mountain rides",
          "Breathable warmth with a quiet finish",
          "Articulated fit for movement",
          "Lightweight layering profile",
          "Reflective accents for low light",
        ],
        seo: {
          title: "Alpine Shell Jacket for Winter Riding | Go Natural",
          description:
            "A calm winter shell built for mountain movement, breathable warmth, and quiet protection in cold conditions.",
          ogTitle: "Alpine Shell Jacket — Quiet Winter Layer",
          ogDescription:
            "Refined winter protection for mountain rides with breathable warmth and a clean, quiet silhouette.",
        },
      },
      es: {
        title: "Chaqueta Alpine Shell — Capa de Invierno Silenciosa",
        description:
          "Capa de invierno sobria, pensada para moverse con control en días fríos de montaña.",
        shortDescription:
          "Shell protector con abrigo respirable y silueta limpia para largas jornadas en nieve.",
        longDescription: [
          "Pensada para el invierno con una sensación técnica y serena, equilibra protección y movilidad sin ruido visual.",
          "Detalles técnicos: patrón articulado, puños preparados para tormenta y capucha estilizada para uso en capas.",
          "Cuidado: lavar en frío, secar al aire. Evitar suavizantes y calor alto.",
          "Envío gratis incluido.",
        ],
        features: [
          "Shell preparado para frío y montaña",
          "Abrigo respirable con acabado discreto",
          "Corte articulado para moverse con libertad",
          "Perfil liviano para usar en capas",
          "Detalles reflectantes en baja luz",
        ],
        seo: {
          title: "Chaqueta Alpine Shell para Invierno | Go Natural",
          description:
            "Chaqueta invernal sobria para montaña: abrigo respirable, protección limpia y movimiento controlado.",
          ogTitle: "Chaqueta Alpine Shell — Capa de Invierno Silenciosa",
          ogDescription:
            "Protección refinada para días fríos en montaña con abrigo respirable y silueta limpia.",
        },
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "bright-blue", label: "Bright Blue", priceModifier: 0 },
          { value: "denim-blue", label: "Denim Blue", priceModifier: 0 },
          { value: "army-green", label: "Army Green", priceModifier: 0 },
          { value: "red", label: "Red", priceModifier: 0 },
          { value: "light-gray", label: "Light Gray", priceModifier: 0 },
          { value: "dark-gray", label: "Dark Gray", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "M",
        options: [
          { value: "S", label: "S", priceModifier: 0 },
          { value: "M", label: "M", priceModifier: 0 },
          { value: "L", label: "L", priceModifier: 0 },
          { value: "XL", label: "XL", priceModifier: 0 },
          { value: "2XL", label: "2XL", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-ski-snow-pants-001",
    slug: "gn-ski-snow-pants-001",
    title: "Alpine Snow Pants — Quiet Winter Protection",
    price: 69.99,
    category: "Mountain & Snow",
    images: [
      "/assets/images/products/gn-ski-snow-pants-001/featured.webp"
    ],
    description:
      "A calm, technical pant designed for winter movement and steady protection.",
    shortDescription:
      "Weather-ready snow pants with a quiet finish, built for cold days in the mountains.",
    longDescription: [
      "Designed for winter travel, these pants balance thermal protection, durable fabric, and a clean silhouette that moves with you.",
      "Technical details: articulated knees, reinforced panels, and a weather-sealed waist for long days in cold conditions.",
      "Care: machine wash cold, line dry. Avoid softeners and high heat.",
      "Free shipping included.",
    ],
    features: [
      "Thermal protection for winter conditions",
      "Weather-resistant shell for mountain use",
      "Articulated fit for freer movement",
      "Reinforced zones for durability",
      "Quiet, technical finish",
    ],
    freeShipping: true,
    translations: {
      en: {
        title: "Alpine Snow Pants — Quiet Winter Protection",
        description:
          "A calm, technical pant designed for winter movement and steady protection.",
        shortDescription:
          "Weather-ready snow pants with a quiet finish, built for cold days in the mountains.",
        longDescription: [
          "Designed for winter travel, these pants balance thermal protection, durable fabric, and a clean silhouette that moves with you.",
          "Technical details: articulated knees, reinforced panels, and a weather-sealed waist for long days in cold conditions.",
          "Care: machine wash cold, line dry. Avoid softeners and high heat.",
          "Free shipping included.",
        ],
        features: [
          "Thermal protection for winter conditions",
          "Weather-resistant shell for mountain use",
          "Articulated fit for freer movement",
          "Reinforced zones for durability",
          "Quiet, technical finish",
        ],
        seo: {
          title: "Alpine Snow Pants for Winter Riding | Go Natural",
          description:
            "Premium snow pants for mountain days with thermal protection, durable fabric, and a calm, technical silhouette.",
        },
      },
      es: {
        title: "Pantalón Alpine Snow — Protección Invernal Silenciosa",
        description:
          "Pantalón técnico y sobrio para moverse con calma en invierno.",
        shortDescription:
          "Pantalón de nieve con acabado silencioso, pensado para días fríos en montaña.",
        longDescription: [
          "Diseñado para el invierno, equilibra protección térmica, tejido resistente y una silueta limpia que acompaña el movimiento.",
          "Detalles técnicos: rodillas articuladas, refuerzos y cintura sellada para jornadas largas en frío.",
          "Cuidado: lavar en frío, secar al aire. Evitar suavizantes y calor alto.",
          "Envío gratis incluido.",
        ],
        features: [
          "Protección térmica para clima invernal",
          "Shell resistente al clima de montaña",
          "Corte articulado para moverse mejor",
          "Zonas reforzadas para mayor durabilidad",
          "Acabado técnico y silencioso",
        ],
        seo: {
          title: "Pantalón Alpine Snow para Invierno | Go Natural",
          description:
            "Pantalón de nieve premium para montaña con protección térmica, tejido resistente y silueta técnica y sobria.",
        },
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "light-grey-black", label: "Light Grey & Black", priceModifier: 0 },
          { value: "dark-grey-black", label: "Dark Grey & Black", priceModifier: 0 },
          { value: "dark-grey-green", label: "Dark Grey & Green", priceModifier: 0 },
          { value: "dark-grey-navy", label: "Dark Grey & Navy", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño (US)",
        default: "32us",
        options: [
          { value: "30us", label: "30 US", priceModifier: 0 },
          { value: "32us", label: "32 US", priceModifier: 0 },
          { value: "34us", label: "34 US", priceModifier: 0 },
          { value: "36us", label: "36 US", priceModifier: 0 },
          { value: "38us", label: "38 US", priceModifier: 0 },
          { value: "40us", label: "40 US", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-outdoor-shoes-001",
    slug: "gn-outdoor-shoes-001",
    title: "Trekking Shoes — Quiet Terrain Stability",
    price: 88.89,
    category: "Outdoor & Adventure",
    images: [
      "/assets/images/products/gn-outdoor-shoes-001/gold.webp"
    ],
    description:
      "Steady footing for long trails, built with a calm, technical finish.",
    shortDescription:
      "Trekking shoes designed for cold, variable conditions and long days on the mountain.",
    longDescription: [
      "Balanced for trekking and winter terrain, these shoes blend protection, grip, and a clean profile that holds up to real use.",
      "Their construction supports long-distance comfort while keeping a quiet, premium look on and off trail.",
      "Care: wipe clean, air dry. Avoid direct heat and prolonged saturation.",
      "Free shipping included.",
    ],
    features: [
      "Thermal protection for cold trail conditions",
      "Weather-resistant upper for mountain use",
      "Stable midsole for long-distance comfort",
      "High-traction outsole for mixed terrain",
      "Durable build with a quiet finish",
    ],
    freeShipping: true,
    translations: {
      en: {
        title: "Trekking Shoes — Quiet Terrain Stability",
        description:
          "Steady footing for long trails, built with a calm, technical finish.",
        shortDescription:
          "Trekking shoes designed for cold, variable conditions and long days on the mountain.",
        longDescription: [
          "Balanced for trekking and winter terrain, these shoes blend protection, grip, and a clean profile that holds up to real use.",
          "Their construction supports long-distance comfort while keeping a quiet, premium look on and off trail.",
          "Care: wipe clean, air dry. Avoid direct heat and prolonged saturation.",
          "Free shipping included.",
        ],
        features: [
          "Thermal protection for cold trail conditions",
          "Weather-resistant upper for mountain use",
          "Stable midsole for long-distance comfort",
          "High-traction outsole for mixed terrain",
          "Durable build with a quiet finish",
        ],
        seo: {
          title: "Trekking Shoes for Winter Trails | Go Natural",
          description:
            "Premium trekking shoes for cold, variable terrain with steady grip, durable protection, and a quiet outdoor silhouette.",
        },
      },
      es: {
        title: "Zapatillas de Trekking — Estabilidad Silenciosa",
        description:
          "Pisada firme para rutas largas con un acabado técnico y sobrio.",
        shortDescription:
          "Zapatillas de trekking pensadas para frío, clima variable y jornadas largas en montaña.",
        longDescription: [
          "Equilibradas para trekking y terreno invernal, combinan protección, agarre y un perfil limpio que resiste el uso real.",
          "Su construcción acompaña el confort en distancia sin perder una estética premium y discreta.",
          "Cuidado: limpiar con paño húmedo y secar al aire. Evitar calor directo y saturación prolongada.",
          "Envío gratis incluido.",
        ],
        features: [
          "Protección térmica para rutas frías",
          "Upper resistente al clima de montaña",
          "Media suela estable para largas distancias",
          "Suela de alto agarre en terreno mixto",
          "Construcción durable y sobria",
        ],
        seo: {
          title: "Zapatillas de Trekking Invernales | Go Natural",
          description:
            "Zapatillas premium para trekking en frío: agarre estable, protección resistente y una silueta sobria y técnica.",
        },
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "gold", label: "Gold", priceModifier: 0 },
          { value: "grey", label: "Grey", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
          { value: "46", label: "46", priceModifier: 0 },
          { value: "47", label: "47", priceModifier: 0 },
        ],
      },
    ],
  },
  {
    id: "gn-outdoor-shoes-002",
    slug: "gn-outdoor-shoes-002",
    title: "Trekking Shoes — Steady Long-Distance Comfort",
    price: 59.79,
    category: "Outdoor & Adventure",
    images: [
      "/assets/images/products/gn-outdoor-shoes-002/featured.webp"
    ],
    description:
      "Comfort and stability designed for long walks and honest trail use.",
    shortDescription:
      "Trekking shoes built for steady grip, calm support, and long days outside.",
    longDescription: [
      "Designed for real trekking, this pair balances comfort, traction, and a sober silhouette that holds up to long distances.",
      "The upper protects against cold and changing conditions while keeping a clean, functional feel on the trail.",
      "Care: wipe clean, air dry. Avoid direct heat and prolonged saturation.",
      "Free shipping included.",
    ],
    features: [
      "Stable comfort for long walks",
      "Reliable traction on mixed terrain",
      "Weather-ready upper for cold conditions",
      "Supportive fit without excess bulk",
      "Durable build with a quiet finish",
    ],
    freeShipping: true,
    translations: {
      en: {
        title: "Trekking Shoes — Steady Long-Distance Comfort",
        description:
          "Comfort and stability designed for long walks and honest trail use.",
        shortDescription:
          "Trekking shoes built for steady grip, calm support, and long days outside.",
        longDescription: [
          "Designed for real trekking, this pair balances comfort, traction, and a sober silhouette that holds up to long distances.",
          "The upper protects against cold and changing conditions while keeping a clean, functional feel on the trail.",
          "Care: wipe clean, air dry. Avoid direct heat and prolonged saturation.",
          "Free shipping included.",
        ],
        features: [
          "Stable comfort for long walks",
          "Reliable traction on mixed terrain",
          "Weather-ready upper for cold conditions",
          "Supportive fit without excess bulk",
          "Durable build with a quiet finish",
        ],
        seo: {
          title: "Trekking Shoes for Long Walks | Go Natural",
          description:
            "Premium trekking shoes for long-distance comfort, steady grip, and real trail use in changing outdoor conditions.",
        },
      },
      es: {
        title: "Zapatillas de Trekking — Confort para Largas Distancias",
        description:
          "Confort y estabilidad pensados para caminatas largas y uso real en sendero.",
        shortDescription:
          "Zapatillas de trekking con agarre seguro, soporte calmo y jornadas largas al aire libre.",
        longDescription: [
          "Pensadas para trekking real, equilibran comodidad, tracción y una silueta sobria que acompaña largas distancias.",
          "El upper protege frente al frío y al clima variable con un enfoque funcional y discreto.",
          "Cuidado: limpiar con paño húmedo y secar al aire. Evitar calor directo y saturación prolongada.",
          "Envío gratis incluido.",
        ],
        features: [
          "Confort estable para caminatas largas",
          "Tracción confiable en terreno mixto",
          "Upper preparado para clima frío",
          "Calce firme sin exceso de volumen",
          "Construcción durable y silenciosa",
        ],
        seo: {
          title: "Zapatillas de Trekking para Caminatas Largas | Go Natural",
          description:
            "Zapatillas premium para trekking con confort prolongado, agarre seguro y uso real en condiciones cambiantes.",
        },
      },


    },
    variants: [
      {
        type: "color",
        label: "Color",
        default: "black",
        options: [
          { value: "black", label: "Black", priceModifier: 0 },
          { value: "light-brown", label: "Light Brown", priceModifier: 0 },
          { value: "grey", label: "Grey", priceModifier: 0 },
          { value: "green", label: "Green", priceModifier: 0 },
        ],
      },
      {
        type: "size",
        label: "Tamaño",
        default: "42",
        options: [
          { value: "40", label: "40", priceModifier: 0 },
          { value: "41", label: "41", priceModifier: 0 },
          { value: "42", label: "42", priceModifier: 0 },
          { value: "43", label: "43", priceModifier: 0 },
          { value: "44", label: "44", priceModifier: 0 },
          { value: "45", label: "45", priceModifier: 0 },
        ],
      },
    ],
  },
  // ===== WATER SPORTS - DIVING & SWIMMING EQUIPMENT =====
  {
    id: "gn-water-001",
    title: "Máscara de Snorkel Full Face con Soporte para Cámara",
    price: 19.90,
    category: "Diving & Swimming Equipment",
    images: [
      "/assets/images/products/gn-water-001/black/featured.webp",
    ],
    description:
      "Máscara full face diseñada para snorkel y natación recreativa, con visión panorámica 180°, sistema antiempañamiento y soporte desmontable para cámara.",
    features: [
      "Visión panorámica 180°",
      "Sistema antiempañamiento",
      "Sistema antifugas",
      "Soporte para cámara desmontable",
      "Sellado en silicona médica",
      "Talla: L/XL",
      "Color: Negro",
      "Unisex - Adultos",
    ],
    translations: {
      en: {
        title: "Full Face Snorkel Mask with Camera Mount",
        description:
          "Full face mask for snorkeling and recreational swimming with 180° panoramic view, anti-fog system, and removable camera mount.",
        features: [
          "180° panoramic view",
          "Anti-fog system",
          "Anti-leak system",
          "Removable camera mount",
          "Medical-grade silicone seal",
          "Size: L/XL",
          "Color: Black",
          "Unisex - Adults",
        ],
      },
      es: {
        title: "Máscara de Snorkel Full Face con Soporte para Cámara",
        description:
          "Máscara full face diseñada para snorkel y natación recreativa, con visión panorámica 180°, sistema antiempañamiento y soporte desmontable para cámara.",
        features: [
          "Visión panorámica 180°",
          "Sistema antiempañamiento",
          "Sistema antifugas",
          "Soporte para cámara desmontable",
          "Sellado en silicona médica",
          "Talla: L/XL",
          "Color: Negro",
          "Unisex - Adultos",
        ],
      },


    },
    variants: {
      type: "color",
      label: "Color",
      default: "blue",
      options: [
        { value: "black", label: "Negro" },
        { value: "blue", label: "Azul" },
        { value: "pink", label: "Rosa" },
      ],
    },
  },
  {
    id: "gn-water-002",
    title: "Calcetines de Agua de Neopreno 3 mm",
    price: 15.99,
    category: "Diving & Swimming Equipment",
    images: [
      "/assets/images/products/gn-water-002/featured.webp"
    ],
    description:
      "Calcetines de neopreno 3 mm para protección térmica y antideslizante en deportes acuáticos.",
    features: [
      "Neopreno 3 mm",
      "Protección térmica media",
      "Suela antideslizante",
      "Diseño flexible",
      "Tallas disponibles: S, M, L, XL",
      "Color: Negro",
      "Unisex",
    ],
    translations: {
      en: {
        title: "3 mm Neoprene Water Socks",
        description:
          "3 mm neoprene socks for thermal protection and anti-slip grip in water sports.",
        features: [
          "3 mm neoprene",
          "Medium thermal protection",
          "Anti-slip sole",
          "Flexible design",
          "Sizes: S, M, L, XL",
          "Color: Black",
          "Unisex",
        ],
      },
      es: {
        title: "Calcetines de Agua de Neopreno 3 mm",
        description:
          "Calcetines de neopreno 3 mm para protección térmica y antideslizante en deportes acuáticos.",
        features: [
          "Neopreno 3 mm",
          "Protección térmica media",
          "Suela antideslizante",
          "Diseño flexible",
          "Tallas disponibles: S, M, L, XL",
          "Color: Negro",
          "Unisex",
        ],
      },


    },
    variants: {
      type: "size",
      label: "Tamaño",
      default: "L",
      options: [
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "L", label: "L" },
        { value: "XL", label: "XL" },
        { value: "XXL", label: "XXL" },
      ],
    },
  },
  {
    id: "gn-water-003",
    title: "Guantes de Buceo de Neopreno 3 mm",
    price: 12.99 ,
    category: "Diving & Swimming Equipment",
    images: [
      "/assets/images/products/gn-water-003/image.webp"
    ],
    description:
      "Guantes de neopreno 3 mm diseñados para buceo, snorkel y kayak, con protección térmica y resistencia al corte.",
    features: [
      "Neopreno 3 mm",
      "Resistencia al corte",
      "Ajuste con velcro",
      "Buen agarre",
      "Tallas disponibles: S, M, L, XL",
      "Color: Negro",
      "Unisex",
    ],
    translations: {
      en: {
        title: "3 mm Neoprene Diving Gloves",
        description:
          "3 mm neoprene gloves designed for diving, snorkeling, and kayaking with thermal protection and cut resistance.",
        features: [
          "3 mm neoprene",
          "Cut resistance",
          "Velcro adjustment",
          "Good grip",
          "Sizes: S, M, L, XL",
          "Color: Black",
          "Unisex",
        ],
      },
      es: {
        title: "Guantes de Buceo de Neopreno 3 mm",
        description:
          "Guantes de neopreno 3 mm diseñados para buceo, snorkel y kayak, con protección térmica y resistencia al corte.",
        features: [
          "Neopreno 3 mm",
          "Resistencia al corte",
          "Ajuste con velcro",
          "Buen agarre",
          "Tallas disponibles: S, M, L, XL",
          "Color: Negro",
          "Unisex",
        ],
      },


    },
    variants: {
      type: "size",
      label: "Tamaño",
      default: "XL",
      options: [
        { value: "S", label: "S" },
        { value: "M", label: "M" },
        { value: "L", label: "L" },
        { value: "XL", label: "XL" },
      ],
    },
  },
  {
    id: "gn-water-004",
    title: "Aletas de Snorkel Ajustables de Viaje",
    price: 39.90,
    category: "Diving & Swimming Equipment",
    images: [
        "/assets/images/products/gn-water-004/turquesa/featured.webp"
    ],
    description:
      "Aletas ajustables compactas, ideales para snorkel y viajes, compatibles con botines.",
    features: [
      "Talón abierto ajustable",
      "Uso con botines",
      "Diseño compacto de viaje",
      "Incluye bolsa",
      "Tallas: S/M, L/XL",
      "Colores: Azul, Negro, Verde, Rosa, Gris",
      "Unisex",
    ],
    translations: {
      en: {
        title: "Adjustable Travel Snorkel Fins",
        description:
          "Compact adjustable fins, ideal for snorkeling and travel, compatible with booties.",
        features: [
          "Adjustable open-heel",
          "Use with booties",
          "Compact travel design",
          "Includes bag",
          "Sizes: S/M, L/XL",
          "Colors: Blue, Black, Green, Pink, Gray",
          "Unisex",
        ],
      },
      es: {
        title: "Aletas de Snorkel Ajustables de Viaje",
        description:
          "Aletas ajustables compactas, ideales para snorkel y viajes, compatibles con botines.",
        features: [
          "Talón abierto ajustable",
          "Uso con botines",
          "Diseño compacto de viaje",
          "Incluye bolsa",
          "Tallas: S/M, L/XL",
          "Colores: Azul, Negro, Verde, Rosa, Gris",
          "Unisex",
        ],
      },


    },
    variants: {
      type: "color",
      label: "Color",
      default: "gris",
      options: [
        { value: "gris", label: "Gris" },
        { value: "azul", label: "Azul" },
        { value: "turquesa", label: "Turquesa" },
        { value: "blanco", label: "Blanco" },
        { value: "rosa", label: "Rosa" },
        { value: "negro", label: "Negro" },
      ],
    },
  },
  {
    id: "gn-water-006",
    title: "Mochila / Bolsa Seca Impermeable PVC",
    price: 35.90,
    category: "Diving & Swimming Equipment",
    images: [
        "/assets/images/products/gn-water-006/30l-green/image.webp"
    ],
    description:
      "Bolsa seca impermeable de PVC para deportes acuáticos y outdoor.",
    features: [
      "Impermeable",
      "Cierre enrollable",
      "Ligera y resistente",
      "Uso multipropósito",
      "Capacidades: 10 L, 20 L, 30 L",
      "Colores: Amarillo, Negro, Verde",
      "Unisex",
    ],
    translations: {
      en: {
        title: "PVC Waterproof Dry Bag / Backpack",
        description:
          "PVC waterproof dry bag for water sports and outdoor activities.",
        features: [
          "Waterproof",
          "Roll-top closure",
          "Lightweight and durable",
          "Multipurpose use",
          "Capacities: 10 L, 20 L, 30 L",
          "Colors: Yellow, Black, Green",
          "Unisex",
        ],
      },
      es: {
        title: "Mochila / Bolsa Seca Impermeable PVC",
        description:
          "Bolsa seca impermeable de PVC para deportes acuáticos y outdoor.",
        features: [
          "Impermeable",
          "Cierre enrollable",
          "Ligera y resistente",
          "Uso multipropósito",
          "Capacidades: 10 L, 20 L, 30 L",
          "Colores: Amarillo, Negro, Verde",
          "Unisex",
        ],
      },


    },
    variants: {
      type: "capacity_color",
      label: "Capacidad / Color",
      default: "10l-yellow",
      options: [
        { value: "10l-yellow", label: "10L Yellow" },
        { value: "10l-black", label: "10L Black" },
        { value: "20l-yellow", label: "20L Yellow" },
        { value: "20l-black", label: "20L Black" },
        { value: "30l-yellow", label: "30L Yellow" },
        { value: "30l-black", label: "30L Black" },
        { value: "30l-green", label: "30L Green" },
        { value: "40l-yellow", label: "40L Yellow" },
        { value: "40l-black", label: "40L Black" },
        { value: "40l-green", label: "40L Green" },
        { value: "40l-coffee", label: "40L Coffee" },
      ],
    },
  },
  {
    id: "gn-water-007",
    title: "TRIMIX Mini Scuba Tank 0.5L",
    price: 159.90,
    category: "Water & Exploration Gear",
    images: [
      "/assets/images/products/gn-water-007/image.webp"
    ],
    description:
      "Mini tanque de buceo TRIMIX de 0.5L para exploración costera controlada y momentos breves bajo el agua.",
    shortDescription:
      "Autonomía corta, controlada y segura para exploración de superficie. Equipo personal para uso recreativo responsable.",
    longDescription: [
      "Un mini tanque compacto pensado para respiraciones breves en exploración costera. Ideal para complementar snorkel avanzado y momentos de inmersión superficial.",
      "Uso recomendado en aguas tranquilas y poco profundas, con enfoque recreativo y controlado. No está diseñado para buceo profesional ni inmersiones prolongadas.",
      "Su tamaño prioriza portabilidad y facilidad de transporte, manteniendo una experiencia de uso clara y directa.",
      "Una herramienta personal para quienes buscan extender unos minutos la exploración bajo el agua con responsabilidad.",
    ],
    features: [
      "Capacidad real: 0.5L",
      "Autonomía breve para inmersión superficial",
      "Uso recomendado en poca profundidad",
      "Construcción resistente para entorno marino",
      "Formato compacto y portable",
    ],
    translations: {
      en: {
        title: "TRIMIX Mini Scuba Tank 0.5L",
        description:
          "0.5L TRIMIX mini scuba tank for controlled coastal exploration and brief moments underwater.",
        features: [
          "Real capacity: 0.5L",
          "Short autonomy for surface immersion",
          "Recommended for shallow depth",
          "Durable build for marine environment",
          "Compact and portable format",
        ],
      },
      es: {
        title: "TRIMIX Mini Scuba Tank 0.5L",
        description:
          "Mini tanque de buceo TRIMIX de 0.5L para exploración costera controlada y momentos breves bajo el agua.",
        features: [
          "Capacidad real: 0.5L",
          "Autonomía breve para inmersión superficial",
          "Uso recomendado en poca profundidad",
          "Construcción resistente para entorno marino",
          "Formato compacto y portable",
        ],
      },


    },
  },
  // ===== OUTDOOR & ADVENTURE =====
  {
    id: "gn-camping-survival-001",
    title: "BISINNA Portable Ice Box (6L, 13.5L, 22L)",
    price: 50.00,
    category: "Camping & Survival Gear",
    images: [
      "/assets/images/products/gn-camping-survival-001/featured/featured.webp"
    ],
    description:
      "Conservación térmica compacta para travesías reales. Silenciosa, confiable, lista para salir.",
    shortDescription:
      "Caja térmica portátil BISINNA para campamentos y rutas largas. Frío estable, formato compacto.",
    longDescription: [
      "Diseñada para autonomía en salidas reales. Mantiene el frío cuando estás lejos de todo.",
      "Compacta y resistente, pensada para camping, overland, pesca y travesías con poco margen.",
      "Sin exceso. Solo la capacidad justa y el aislamiento que necesitás para seguir en ruta.",
    ],
    features: [
      "Aislamiento térmico estable para jornadas extendidas",
      "Formato portable para campamentos y travesías",
      "Estructura robusta para uso outdoor real",
      "Apertura simple y sellado confiable",
      "Pensada para carga compacta y transporte fácil",
    ],
    translations: {
      en: {
        title: "BISINNA Portable Ice Box (6L, 13.5L, 22L)",
        description:
          "Compact thermal storage for real trips. Quiet, reliable, ready to go.",
        features: [
          "Stable thermal insulation for long days",
          "Portable format for camps and overland trips",
          "Robust structure for real outdoor use",
          "Simple opening and reliable seal",
          "Built for compact loads and easy transport",
        ],
      },
      es: {
        title: "BISINNA Nevera Portátil (6L, 13.5L, 22L)",
        description:
          "Conservación térmica compacta para travesías reales. Silenciosa, confiable, lista para salir.",
        features: [
          "Aislamiento térmico estable para jornadas extendidas",
          "Formato portable para campamentos y travesías",
          "Estructura robusta para uso outdoor real",
          "Apertura simple y sellado confiable",
          "Pensada para carga compacta y transporte fácil",
        ],
      },


    },
    variants: {
      type: "capacity",
      label: "Capacidad",
      default: "6L",
      options: [
        { value: "6L", label: "6L White", priceModifier: 0 },
        { value: "13.5L", label: "13.5L White", priceModifier: 12 },
        { value: "22L", label: "22L White", priceModifier: 22 },
      ],
    },
  },
  {
    id: "gn-camping-survival-002",
    title: "WIDESEA Portable Gas Stove (Gas Stove, With Adaptor, With Stable Support)",
    price: 24.90,
    category: "Camping & Survival Gear",
    images: [
      "/assets/images/products/gn-camping-survival-002/featured/featured.webp"
    ],
    description:
      "Hornillo portátil WIDESEA para cocina real en campamento. Control preciso, formato compacto.",
    shortDescription:
      "Cocina estable y segura en ruta. Un equipo esencial para travesías y campamento real.",
    longDescription: [
      "Diseñado para cocinar cuando el entorno manda. Encendido directo, control de llama y estabilidad en terreno variable.",
      "Formato portátil pensado para mochila, overland y campamento técnico. Se integra sin ocupar espacio crítico.",
      "Un equipo confiable para preparar comida caliente con poco margen y mucha exposición.",
    ],
    features: [
      "Control de llama preciso para cocción segura",
      "Estructura compacta y estable para terreno real",
      "Encendido rápido y operación simple",
      "Materiales resistentes a uso outdoor continuo",
      "Pensado para travesías, campamento y montaña",
    ],
    translations: {
      en: {
        title:
          "WIDESEA Portable Gas Stove (Gas Stove, With Adaptor, With Stable Support)",
        description:
          "Portable WIDESEA stove for real camp cooking. Precise control, compact format.",
        features: [
          "Precise flame control for safe cooking",
          "Compact and stable structure for real terrain",
          "Fast ignition and simple operation",
          "Materials resistant to continuous outdoor use",
          "Built for trips, camping, and mountains",
        ],
      },
      es: {
        title:
          "WIDESEA Hornillo Portátil (Hornillo, Con Adaptador, Con Soporte Estable)",
        description:
          "Hornillo portátil WIDESEA para cocina real en campamento. Control preciso, formato compacto.",
        features: [
          "Control de llama preciso para cocción segura",
          "Estructura compacta y estable para terreno real",
          "Encendido rápido y operación simple",
          "Materiales resistentes a uso outdoor continuo",
          "Pensado para travesías, campamento y montaña",
        ],
      },


    },
    variants: {
      type: "configuration",
      label: "Configuración",
      default: "gas-stove",
      options: [
        { value: "gas-stove", label: "Gas stove", priceModifier: 0 },
        { value: "with-adaptor", label: "With adaptor", priceModifier: 0 },
        { value: "with-stable-support", label: "With stable support", priceModifier: 0 },
      ],
    },
  },
  {
    id: "gn-outdoor-001",
    title: "Tienda de Campaña Ultraligera 1–2 Personas (Económica)",
    price: 33.90,
    category: "Camping & Survival Gear",
    images: [
        "/assets/images/products/gn-outdoor-001/featured.webp"
    ],
    description:
      "Tienda de campaña compacta y ultraligera para camping y trekking, ideal para una o dos personas.",
    features: [
      "Capacidad: 1-2 personas",
      "Temporada: 3 estaciones",
      "Material: Poliéster + Fibra de vidrio",
      "Impermeabilidad: Sí",
      "Peso: <1.2 kg",
      "Compacta y fácil de montar",
    ],
    translations: {
      en: {
        title: "Ultralight Camping Tent 1–2 Person (Budget)",
        description:
          "Compact ultralight tent for camping and trekking, ideal for one or two people.",
        features: [
          "Capacity: 1–2 people",
          "Season: 3 seasons",
          "Material: Polyester + fiberglass",
          "Waterproof: Yes",
          "Weight: <1.2 kg",
          "Compact and easy to set up",
        ],
      },
      es: {
        title: "Tienda de Campaña Ultraligera 1–2 Personas (Económica)",
        description:
          "Tienda de campaña compacta y ultraligera para camping y trekking, ideal para una o dos personas.",
        features: [
          "Capacidad: 1-2 personas",
          "Temporada: 3 estaciones",
          "Material: Poliéster + Fibra de vidrio",
          "Impermeabilidad: Sí",
          "Peso: <1.2 kg",
          "Compacta y fácil de montar",
        ],
      },


    },
    variants: {
      type: "capacity",
      label: "Capacidad",
      default: "one-person",
      options: [
        { value: "one-person", label: "Para una persona", priceModifier: 0 },
        { value: "two-person", label: "Para dos personas", priceModifier: 5 },
      ],
    },
  },
  {
    id: "gn-outdoor-002",
    title: "Tienda Naturehike Cloud Up (Premium)",
    price: 179.90,
    category: "Camping & Survival Gear",
    images: [
      "/assets/images/products/gn-outdoor-002/featured/featured.webp"
    ],
    description:
      "Tienda de campaña premium ultraligera diseñada para trekking y camping técnico en condiciones exigentes.",
    features: [
      "Capacidad: 1-3 personas",
      "Temporada: 4 estaciones",
      "Material: Nailon 20D + Aluminio",
      "Impermeabilidad: >3000 mm",
      "Peso: Ultraligero",
      "Diseño técnico premium",
    ],
    translations: {
      en: {
        title: "Naturehike Cloud Up Tent (Premium)",
        description:
          "Premium ultralight tent designed for trekking and technical camping in demanding conditions.",
        features: [
          "Capacity: 1–3 people",
          "Season: 4 seasons",
          "Material: 20D nylon + aluminum",
          "Waterproof: >3000 mm",
          "Weight: Ultralight",
          "Premium technical design",
        ],
      },
      es: {
        title: "Tienda Naturehike Cloud Up (Premium)",
        description:
          "Tienda de campaña premium ultraligera diseñada para trekking y camping técnico en condiciones exigentes.",
        features: [
          "Capacidad: 1-3 personas",
          "Temporada: 4 estaciones",
          "Material: Nailon 20D + Aluminio",
          "Impermeabilidad: >3000 mm",
          "Peso: Ultraligero",
          "Diseño técnico premium",
        ],
      },


    },
  },
  {
    id: "gn-outdoor-003",
    title: "Linterna LED Táctica Recargable 2000 LM",
    price: 8.99,
    category: "Outdoor Lighting",
    images: [
        "/assets/images/products/gn-outdoor-003/image.webp"
    ],
    description:
      "Linterna LED táctica de alta potencia para camping, supervivencia y actividades nocturnas.",
    features: [
      "Potencia: 2000 lúmenes",
      "Zoom: Ajustable",
      "Recargable: USB",
      "Impermeable: Sí",
      "Modos: Alto / Medio / Bajo",
      "Diseño táctica resistente",
    ],
    translations: {
      en: {
        title: "Rechargeable Tactical LED Flashlight 2000 LM",
        description:
          "High-power tactical LED flashlight for camping, survival, and night activities.",
        features: [
          "Power: 2000 lumens",
          "Zoom: Adjustable",
          "Rechargeable: USB",
          "Waterproof: Yes",
          "Modes: High / Medium / Low",
          "Durable tactical design",
        ],
      },
      es: {
        title: "Linterna LED Táctica Recargable 2000 LM",
        description:
          "Linterna LED táctica de alta potencia para camping, supervivencia y actividades nocturnas.",
        features: [
          "Potencia: 2000 lúmenes",
          "Zoom: Ajustable",
          "Recargable: USB",
          "Impermeable: Sí",
          "Modos: Alto / Medio / Bajo",
          "Diseño táctica resistente",
        ],
      },


    },
  },
  {
    id: "gn-outdoor-005",
    title: "Cama Plegable de Camping 300 lb",
    price: 59.90,
    category: "Sleeping Systems",
    images: [
        "/assets/images/products/gn-outdoor-005/image1.webp"
    ],
    description:
      "Cama plegable resistente y cómoda para camping y aventuras outdoor.",
    features: [
      "Peso soportado: 150 kg",
      "Material: Aluminio + Oxford",
      "Plegable: Sí",
      "Uso: Camping / Trekking",
      "Cómoda y estable",
      "Fácil montaje",
    ],
    translations: {
      en: {
        title: "Folding Camping Bed 300 lb",
        description:
          "Durable and comfortable folding bed for camping and outdoor adventures.",
        features: [
          "Supported weight: 150 kg",
          "Material: Aluminum + Oxford",
          "Foldable: Yes",
          "Use: Camping / Trekking",
          "Comfortable and stable",
          "Easy setup",
        ],
      },
      es: {
        title: "Cama Plegable de Camping 300 lb",
        description:
          "Cama plegable resistente y cómoda para camping y aventuras outdoor.",
        features: [
          "Peso soportado: 150 kg",
          "Material: Aluminio + Oxford",
          "Plegable: Sí",
          "Uso: Camping / Trekking",
          "Cómoda y estable",
          "Fácil montaje",
        ],
      },


    },
    variants: {
      type: "color",
      label: "Color",
      default: "blanco",
      options: [
        { value: "blanco", label: "Blanco", priceModifier: 0 },
        { value: "verde", label: "Verde", priceModifier: 5 },
        { value: "negro", label: "Negro", priceModifier: 10 },
      ],
    },
  },
  {
    id: "gn-outdoor-007",
    title: "Saco de Dormir PACOONE (4 Estaciones)",
    price: 29.90,
    category: "Camping & Survival Gear",
    images: [
        "/assets/images/products/gn-outdoor-007/verde/image.webp"
    ],
    description:
      "Saco de dormir para camping, montaña e invierno. Diseñado para 4 estaciones con nivel térmico cálido.",
    features: [
      "Temporada: 4 estaciones",
      "Material: Algodón / fibra sintética",
      "Nivel térmico: Cálido",
      "Peso: Ligero",
      "Portátil: Sí",
      "Incluye bolsa de compresión: Sí",
    ],
    translations: {
      en: {
        title: "PACOONE Sleeping Bag (4 Seasons)",
        description:
          "Sleeping bag for camping, mountains, and winter. Designed for 4 seasons with warm thermal rating.",
        features: [
          "Season: 4 seasons",
          "Material: Cotton / synthetic fiber",
          "Thermal rating: Warm",
          "Weight: Lightweight",
          "Portable: Yes",
          "Compression bag included: Yes",
        ],
      },
      es: {
        title: "Saco de Dormir PACOONE (4 Estaciones)",
        description:
          "Saco de dormir para camping, montaña e invierno. Diseñado para 4 estaciones con nivel térmico cálido.",
        features: [
          "Temporada: 4 estaciones",
          "Material: Algodón / fibra sintética",
          "Nivel térmico: Cálido",
          "Peso: Ligero",
          "Portátil: Sí",
          "Incluye bolsa de compresión: Sí",
        ],
      },


    },
  },
  {
    id: "gn-outdoor-008",
    title: "Colchoneta / Colchón Inflable TARKA – Autoinflable",
    price: 31.90,
    category: "Camping & Survival Gear",
    images: [
      "/assets/images/products/gn-outdoor-008/camuflado/image.webp"
    ],
    description:
      "Colchoneta inflable autoinflable para trekking y camping ligero. Ultraligera y portátil.",
    features: [
      "Tipo: Colchoneta inflable",
      "Sistema: Autoinflable",
      "Material: Nylon + TPU",
      "Peso: Ultraligero",
      "Portátil: Sí",
      "Incluye bolsa: Sí",
    ],
    translations: {
      en: {
        title: "TARKA Self-Inflating Sleeping Pad",
        description:
          "Self-inflating sleeping pad for trekking and lightweight camping. Ultralight and portable.",
        features: [
          "Type: Inflatable pad",
          "System: Self-inflating",
          "Material: Nylon + TPU",
          "Weight: Ultralight",
          "Portable: Yes",
          "Bag included: Yes",
        ],
      },
      es: {
        title: "Colchoneta / Colchón Inflable TARKA – Autoinflable",
        description:
          "Colchoneta inflable autoinflable para trekking y camping ligero. Ultraligera y portátil.",
        features: [
          "Tipo: Colchoneta inflable",
          "Sistema: Autoinflable",
          "Material: Nylon + TPU",
          "Peso: Ultraligero",
          "Portátil: Sí",
          "Incluye bolsa: Sí",
        ],
      },


    },
  },
  {
    id: "gn-outdoor-009",
    title: "Nevera Portátil Rígida (25 L)",
    price: 195.90,
    category: "Camping & Survival Gear",
    images: [
        "/assets/images/products/gn-outdoor-009/image.webp"
    ],
    description:
      "Nevera portátil rígida para camping, picnic, pesca y playa. Alta retención térmica hasta 24-48 horas.",
    features: [
      "Capacidad: 25 L",
      "Aislamiento térmico: Alta retención",
      "Tiempo frío: 24–48 h",
      "Material: PP / PE / PU",
      "Portátil: Sí",
      "Uso: Outdoor / coche",
    ],
    translations: {
      en: {
        title: "Hard Cooler (25 L)",
        description:
          "Hard portable cooler for camping, picnic, fishing, and beach. High thermal retention up to 24–48 hours.",
        features: [
          "Capacity: 25 L",
          "Thermal insulation: High retention",
          "Cold time: 24–48 h",
          "Material: PP / PE / PU",
          "Portable: Yes",
          "Use: Outdoor / car",
        ],
      },
      es: {
        title: "Nevera Portátil Rígida (25 L)",
        description:
          "Nevera portátil rígida para camping, picnic, pesca y playa. Alta retención térmica hasta 24-48 horas.",
        features: [
          "Capacidad: 25 L",
          "Aislamiento térmico: Alta retención",
          "Tiempo frío: 24–48 h",
          "Material: PP / PE / PU",
          "Portátil: Sí",
          "Uso: Outdoor / coche",
        ],
      },


    },
    variants: {
      type: "color",
      label: "Color",
      default: "white",
      options: [
        { value: "white", label: "White", priceModifier: 0 },
        { value: "sand", label: "Sand", priceModifier: 0 },
        { value: "black", label: "Black", priceModifier: 0 },
      ],
    },
  },
  {
    id: "gn-outdoor-010",
    title: "Mochila Outdoor 50L Impermeable",
    price: 74.90,
    category: "Camping & Survival Gear",
    images: [
      "/assets/images/products/gn-outdoor-010/blue.webp"
    ],
    description:
      "Mochila técnica de 50L para travesías largas. Impermeable, estable y pensada para carga real.",
    shortDescription:
      "Capacidad real para viajes largos y climas variables. Equipo confiable para trekking y campamento.",
    longDescription: [
      "Intro editorial: Una mochila hecha para caminar lejos. Silenciosa, sólida, preparada para días seguidos de ruta.",
      "Pensada para travesías prolongadas: 50L que equilibran espacio y movilidad en trekking, camping y viajes largos.",
      "Uso en climas variables: material impermeable para lluvia, barro y nieve ligera sin comprometer el equipo.",
      "Autonomía y orden: acceso claro, bolsillos útiles y distribución que mantiene el peso estable.",
      "Diseño & funcionalidad: estructura ergonómica con carga repartida para mantener ritmo constante.",
      "Capacidad 50L: volumen real para equipo esencial y capas de abrigo.",
      "Distribución de carga: soporte pensado para peso sostenido en jornadas largas.",
      "Accesos y bolsillos: organización simple para mover sin detener el flujo.",
      "Protección: material impermeable y cierre confiable para exposición continua.",
      "Escenarios de uso: montaña, senderos largos, camping base, viajes de exploración.",
    ],
    features: [
      "Capacidad real 50L para cargas prolongadas",
      "Material impermeable para clima variable",
      "Diseño ergonómico y estable en marcha",
      "Distribución de peso optimizada",
      "Uso multi-entorno en trekking y camping",
      "Preparada para travesías de varios días",
    ],
    translations: {
      en: {
        title: "Waterproof Outdoor Backpack 50L",
        description:
          "50L technical backpack for long trips. Waterproof, stable, and built for real loads.",
        features: [
          "True 50L capacity for extended loads",
          "Waterproof material for variable weather",
          "Ergonomic and stable design on the move",
          "Optimized weight distribution",
          "Multi-environment use for trekking and camping",
          "Ready for multi-day trips",
        ],
      },
      es: {
        title: "Mochila Outdoor 50L Impermeable",
        description:
          "Mochila técnica de 50L para travesías largas. Impermeable, estable y pensada para carga real.",
        features: [
          "Capacidad real 50L para cargas prolongadas",
          "Material impermeable para clima variable",
          "Diseño ergonómico y estable en marcha",
          "Distribución de peso optimizada",
          "Uso multi-entorno en trekking y camping",
          "Preparada para travesías de varios días",
        ],
      },


    },
    variants: {
      type: "color",
      label: "Color",
      default: "black",
      options: [
        { value: "black", label: "Black" },
        { value: "blue", label: "Blue" },
        { value: "red", label: "Red" },
        { value: "orange", label: "Orange" },
        { value: "green", label: "Green" },
      ],
    },
  },
];

export function getProducts(): Product[] {
  return PRODUCTS;
}

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

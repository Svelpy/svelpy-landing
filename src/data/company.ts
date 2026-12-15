import clientsData from "./clients.json";

export type IconName =
  | "code"
  | "saas"
  | "cart"
  | "server"
  | "refresh"
  | "support"
  | "quality"
  | "speed"
  | "transparency"
  | "globe";

export interface CompanyInfo {
  name: string;
  tagline: string;
  titulo: string;
  email: string;
  phone: string;
  whatsapp: string;
  website: string;
  linkedin: string;
  instagram: string;
  facebook: string;
  tiktok: string;
  description: string;
  about: string;
  foundedYear: number;
  location: string;
  mision: string;
  vision: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: IconName;
}

export interface Client {
  id: string;
  name: string;
  url: string;
  company: string;
  logo: string;
  /** Si es true, el logo enlaza a `url` en una pestaña nueva */
  redirect: boolean;
}

export interface CompanyValue {
  id: string;
  icon: IconName;
  title: string;
  description: string;
}

export interface EngagementModel {
  id: string;
  title: string;
  summary: string;
  // Filas de la tabla comparativa (mismo orden en los tres modelos)
  payment: string;
  ownership: string;
  includes: string;
  fit: string;
  cta: string;
}

export interface Faq {
  question: string;
  answer: string;
}

export interface HeroContent {
  title: string;
  description: string;
  primaryCta: string;
  whatsappCta: string;
}

export interface ContactContent {
  title: string;
  description: string;
}

export interface SocialLink {
  id: "instagram" | "facebook" | "tiktok" | "linkedin";
  label: string;
  href: string;
}

// ─── Información de la empresa ───────────────────────────────────────────────

export const companyInfo: CompanyInfo = {
  name: "Svelpy",
  tagline: "// build the future",
  titulo: "Creamos el software que hace posibles tus ideas",
  email: "soporte@svelpy.com",
  phone: "+591 76727537",
  whatsapp: "+591 76727537",
  linkedin: "https://www.linkedin.com/company/svelpy",
  tiktok: "https://www.tiktok.com/@svelpy_bo",
  instagram: "https://www.instagram.com/svelpy/",
  facebook: "https://www.facebook.com/share/1V7vU1Qdoo/",
  website: "https://svelpy.com/",
  description:
    "Desarrollamos sistemas, aplicaciones y plataformas digitales a medida. Convertimos ideas y necesidades en soluciones tecnológicas reales.",
  about:
    "Detrás de cada proyecto hay un equipo que piensa, diseña y desarrolla. Somos Svelpy, un equipo de Santa Cruz que convierte ideas en software.",
  foundedYear: 2025,
  location: "Santa Cruz, Bolivia",
  mision:
    "Impulsar el crecimiento de empresas e instituciones a través de soluciones de software de vanguardia e implementaciones operativas concretas, eliminando la complejidad técnica para que cada cliente opere de forma segura, eficiente y sin fricciones.",
  vision:
    "Posicionar a Svelpy en el mercado latinoamericano como el referente de innovación en software para empresas e instituciones, impulsando la migración hacia herramientas inteligentes, seguras y de rápida adopción.",
};

export const whatsappUrl = `https://wa.me/${companyInfo.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(
  "Hola, me gustaría obtener más información sobre sus servicios de desarrollo de software y agendar una consulta.",
)}`;

export const socialLinks: SocialLink[] = [
  { id: "linkedin", label: "LinkedIn", href: companyInfo.linkedin },
  { id: "instagram", label: "Instagram", href: companyInfo.instagram },
  { id: "facebook", label: "Facebook", href: companyInfo.facebook },
  { id: "tiktok", label: "TikTok", href: companyInfo.tiktok },
];

// ─── Hero ────────────────────────────────────────────────────────────────────

// Textos de la portada. Título y descripción salen de companyInfo, que también
// alimenta los metadatos SEO: al editarlos ahí cambian en ambos lugares.
export const hero: HeroContent = {
  title: companyInfo.titulo,
  description: companyInfo.description,
  primaryCta: "Agendar una reunión",
  whatsappCta: "Escribir por WhatsApp",
};

// ─── Contacto ────────────────────────────────────────────────────────────────

export const contact: ContactContent = {
  title: "Cuéntanos qué necesitas",
  description: "Rellena el formulario con tu idea y nos pondremos en contacto.",
};

// ─── Servicios ───────────────────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: "desarrollo-a-medida",
    title: "Desarrollo de software",
    description:
      "Creamos sistemas que se adaptan a tus necesidades, procesos y objetivos, sin depender de soluciones genéricas.",
    icon: "code",
  },
  {
    id: "saas-platforms",
    title: "Plataformas de suscripción",
    description:
      "Desarrollamos plataformas digitales que puedes ofrecer como producto y poner a disposición de tus propios usuarios.",
    icon: "saas",
  },
  {
    id: "ecommerce",
    title: "Comercio electrónico",
    description:
      "Creamos espacios de venta en línea donde tus clientes pueden descubrir productos, realizar pedidos y comprar.",
    icon: "cart",
  },
  {
    id: "desarrollo-web",
    title: "Desarrollo web",
    description:
      "Creamos sitios web que presentan tus ideas, servicios o proyectos y conectan con las personas que quieres alcanzar.",
    icon: "globe",
  },
  {
    id: "hosting",
    title: "Infraestructura y despliegue",
    description:
      "Nos encargamos de que tu software esté disponible en internet, con la infraestructura necesaria para funcionar y crecer.",
    icon: "server",
  },
];

// ─── Clientes / Empresas ──────────────────────────────────────────────────────

// Para añadir un caso: agrega un objeto en clients.json y sube su logo a /public/clients
export const clients: Client[] = clientsData;

// ─── Valores de la empresa ────────────────────────────────────────────────────

export const companyValues: CompanyValue[] = [
  {
    id: "calidad",
    icon: "quality",
    title: "Calidad ante todo",
    description:
      "Cada línea de código refleja nuestro compromiso con la excelencia técnica y la atención al detalle.",
  },
  {
    id: "velocidad",
    icon: "speed",
    title: "Entrega rápida",
    description:
      "Metodología ágil que garantiza iteraciones rápidas y entregas que generan valor desde el primer día.",
  },
  {
    id: "transparencia",
    icon: "transparency",
    title: "Transparencia total",
    description:
      "Comunicación clara y honesta en cada fase del proyecto, con avances visibles y decisiones compartidas.",
  },
];

// ─── Preguntas frecuentes ─────────────────────────────────────────────────────

export const faqs: Faq[] = [
  {
    question: "¿Cuánto cuesta desarrollar mi software?",
    answer:
      "Depende del alcance y la complejidad de cada proyecto. Después de una reunión inicial te enviamos una propuesta con el detalle del alcance y la inversión, cotizada en bolivianos (Bs) o dólares (USD).",
  },
  {
    question: "¿Cuánto tiempo toma un proyecto?",
    answer:
      "Cada proyecto tiene su propio alcance, por eso definimos el cronograma en la propuesta. Trabajamos por etapas con entregas parciales, asi sabes el estado del desarrollo.",
  },

  {
    question: "¿Cómo son los pagos?",
    answer:
      "Se definen contigo al preparar la propuesta, según el alcance y la duración del proyecto. En general trabajamos por fases, de modo que cada pago corresponde a un avance entregado.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "La entrega no significa que termina nuestra relación. Seguimos en contacto para acompañarte, resolver tus dudas y ayudarte con cualquier inconveniente que pueda surgir. Además, cuentas con 30 días de garantía para corregir posibles errores del desarrollo.",
  },
  {
    question: "¿El código fuente será de mi propiedad?",
    answer:
      "En proyectos de desarrollo a medida, sí: al completar el pago recibes los derechos completos sobre el código desarrollado para ti. En el modelo SaaS por suscripción accedes al uso de la plataforma, y el código y la infraestructura los administra Svelpy.",
  },
  {
    question: "¿Firman acuerdos de confidencialidad?",
    answer:
      "Sí. Tratamos toda la información y documentación de cada proyecto con estricta confidencialidad. Si lo necesitas, también podemos firmar un acuerdo de confidencialidad (NDA) antes de comenzar.",
  },
  {
    question: "¿Por qué elegir Svelpy?",
    answer:
      "No solo desarrollamos software. Nos comprometemos con su funcionamiento y evolución. Nos involucramos en cada proyecto desde el inicio: entendemos tus necesidades, te asesoramos para encontrar la solución adecuada y trabajamos con transparencia en cada etapa. Nuestro compromiso continúa después de la entrega, con acompañamiento, soporte y mejoras para que tu software siga creciendo contigo.",
  },
];

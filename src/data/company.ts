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
  | "transparency";

export interface CompanyInfo {
  name: string;
  tagline: string;
  slogan: string;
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
  // Caso concreto para que un dueño de negocio se reconozca en el servicio
  example: string;
  icon: IconName;
}

export interface Client {
  id: string;
  name: string;
  url: string;
  company: string;
  logo: string;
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

export interface ProcessStep {
  title: string;
  description: string;
}

export interface Faq {
  question: string;
  answer: string;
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
  slogan: "Hacemos el software con el que funciona tu negocio",
  email: "soporte@svelpy.com",
  phone: "+591 76727537",
  whatsapp: "+591 76727537",
  linkedin: "https://www.linkedin.com/company/svelpy",
  tiktok: "https://www.tiktok.com/@svelpy_bo",
  instagram: "https://www.instagram.com/svelpy/",
  facebook: "https://www.facebook.com/share/1V7vU1Qdoo/",
  website: "https://svelpy.com/",
  description:
    "Sistemas a medida, plataformas por suscripción y tiendas en línea para empresas y emprendimientos de Bolivia.",
  about:
    "Somos un equipo de desarrollo de Santa Cruz de la Sierra. Nos ocupamos de la parte técnica para que tú te ocupes de tu negocio.",
  foundedYear: 2025,
  location: "Santa Cruz de la Sierra, Bolivia",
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

// ─── Servicios ───────────────────────────────────────────────────────────────

export const services: Service[] = [
  {
    id: "desarrollo-a-medida",
    title: "Sistemas a medida",
    description:
      "Software hecho para la forma en que ya trabaja tu negocio, desde una primera versión simple hasta una plataforma completa.",
    example: "Un sistema de ventas, inventario y caja para tus sucursales.",
    icon: "code",
  },
  {
    id: "saas-platforms",
    title: "Plataformas SaaS",
    description:
      "Plataformas por suscripción con cuentas de usuario, cobros recurrentes y panel de administración, listas para sumar clientes.",
    example: "Un software de reservas que vendes a otros negocios de tu rubro.",
    icon: "saas",
  },
  {
    id: "ecommerce",
    title: "Tiendas en línea",
    description:
      "Catálogo, inventario y pagos en una tienda pensada para comprar fácil desde el celular.",
    example: "Pedidos con fecha de entrega y pago por QR.",
    icon: "cart",
  },
  {
    id: "hosting",
    title: "Hosting y servidores",
    description:
      "Publicamos y cuidamos tu aplicación: servidor, dominio, certificado de seguridad, copias de seguridad y monitoreo.",
    example: "Mover tu sistema actual a un servidor estable y con respaldo.",
    icon: "server",
  },
];

// ─── Modelos de trabajo ──────────────────────────────────────────────────────

export const engagementModels: EngagementModel[] = [
  {
    id: "a-medida",
    title: "Desarrollo a medida",
    summary: "Construimos tu sistema desde cero.",
    payment:
      "Por hitos de avance, según una propuesta con alcance, cronograma e inversión total.",
    ownership: "Es 100% tuyo al completar el pago.",
    includes: "30 días de garantía después de la entrega.",
    fit: "Tus procesos son propios y quieres ser dueño del sistema.",
    cta: "Pedir una propuesta",
  },
  {
    id: "saas",
    title: "Suscripción",
    summary: "Usas una de nuestras plataformas.",
    payment: "Una cuota mensual, sin inversión inicial.",
    ownership: "Lo administra Svelpy; tú usas la plataforma.",
    includes: "Alojamiento, mantenimiento, actualizaciones y soporte técnico.",
    fit: "Quieres empezar a operar pronto sin invertir en desarrollo.",
    cta: "Consultar planes",
  },
  {
    id: "alojamiento-soporte",
    title: "Alojamiento y soporte",
    summary: "Mantenemos en línea el software que ya tienes.",
    payment: "Una cuota mensual.",
    ownership: "Sigue siendo tuyo.",
    includes:
      "Servidor administrado, dominio, SSL, copias de seguridad, corrección de errores, monitoreo y mejoras según tus prioridades.",
    fit: "Ya tienes un sistema y necesitas que siga funcionando y al día.",
    cta: "Consultar el plan",
  },
];

// ─── Proceso de trabajo ──────────────────────────────────────────────────────

export const processSteps: ProcessStep[] = [
  {
    title: "Reunión inicial",
    description:
      "Conversamos sobre tu negocio y el problema que quieres resolver, y revisamos si es viable técnicamente.",
  },
  {
    title: "Propuesta",
    description:
      "Recibes por escrito el alcance, el cronograma y la inversión total antes de comprometerte.",
  },
  {
    title: "Desarrollo por etapas",
    description:
      "Entregamos avances frecuentes que puedes probar, en lugar de mostrarte todo al final.",
  },
  {
    title: "Entrega y soporte",
    description:
      "Publicamos tu software con 30 días de garantía y, si quieres, un plan de alojamiento y soporte.",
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
      "Depende del alcance y la complejidad de cada proyecto. Después de una reunión inicial te enviamos una propuesta con el detalle del alcance y la inversión, cotizada en bolivianos (BOB) o dólares (USD).",
  },
  {
    question: "¿Cuánto tiempo toma un proyecto?",
    answer:
      "Cada proyecto tiene su propio alcance, por eso definimos el cronograma en la propuesta. Trabajamos por etapas con entregas parciales, así sabes desde el inicio cuándo tendrás cada parte funcionando.",
  },
  {
    question: "¿El código fuente será de mi propiedad?",
    answer:
      "En proyectos de desarrollo a medida, sí: al completar el pago recibes los derechos completos sobre el código desarrollado para ti. En el modelo SaaS por suscripción accedes al uso de la plataforma, y el código y la infraestructura los administra Svelpy.",
  },
  {
    question: "¿Cómo son los pagos?",
    answer:
      "El esquema de pagos se define contigo al preparar la propuesta, según el alcance y la duración del proyecto. Por lo general se organiza por hitos, de modo que cada pago corresponde a un avance entregado.",
  },
  {
    question: "¿Qué pasa después de la entrega?",
    answer:
      "Cuentas con 30 días de garantía para la corrección de errores. Después puedes contratar un plan de alojamiento y soporte para mantener tu software en línea y seguir evolucionándolo.",
  },
  {
    question: "¿Firman acuerdos de confidencialidad?",
    answer:
      "Sí. Toda la información de tu proyecto se trata con estricta confidencialidad y firmamos un acuerdo de confidencialidad (NDA) cuando lo necesitas.",
  },
];

export const siteConfig = {
  name: "NorteDevs",
  tagline: "Desarrollo de Software & Soluciones Digitales",
  email: "jimmyvelandia@outlook.es",
  whatsappNumber: "573001109364", // Número oficial con código de país (57)
  whatsappDefaultMessage:
    "Hola NorteDevs, me gustaría cotizar un proyecto web o sistema a la medida para mi negocio.",
  githubOrgUrl: "https://github.com/NorteDevs",
  location: "Colombia",
  siteUrl: "https://nortedevs.github.io/nortedevs-web",
};

export function getWhatsAppUrl(message = siteConfig.whatsappDefaultMessage) {
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const heroData = {
  badge: "Ingeniería de Software a la Medida",
  title: "Haz visible tu negocio y automatiza tu operación con software a la medida",
  subtitle:
    "Diseñamos sitios web profesionales que atraen nuevos clientes y construimos sistemas internos que reemplazan procesos manuales, cuadernos y hojas de cálculo por plataformas rápidas y seguras.",
  primaryCta: "Cotizar mi proyecto",
  secondaryCta: "Explorar portafolio",
};

export const servicesData = [
  {
    id: "presencia-web",
    title: "Sitios Web & Visibilidad Digital",
    shortDesc:
      "Posiciona tu marca en internet, genera confianza inmediata y convierte visitas en clientes.",
    description:
      "Tener presencia digital hoy es indispensable para que nuevos clientes te encuentren y confíen en tu empresa. Desarrollamos landing pages y sitios corporativos ultrarrápidos, optimizados para celulares y buscadores (SEO).",
    features: [
      "Diseño moderno adaptado a celulares y computadores",
      "Optimización de velocidad y posicionamiento básico en Google",
      "Botones directos a WhatsApp y formularios de captación de clientes",
      "Dominio, certificado de seguridad SSL y despliegue en la nube",
    ],
  },
  {
    id: "sistemas-medida",
    title: "Sistemas de Gestión a la Medida",
    shortDesc:
      "Digitaliza tus procesos internos y toma el control total de tu operación diaria.",
    description:
      "Si tu negocio depende de múltiples archivos de Excel o registros manuales, creamos plataformas web privadas diseñadas exactamente alrededor de tu flujo de trabajo para ahorrar tiempo y evitar errores.",
    features: [
      "Control de inventarios, ventas, citas o reservas",
      "Gestión de usuarios con roles y permisos de seguridad",
      "Paneles administrativos con reportes claros en tiempo real",
      "Arquitectura robusta respaldada por bases de datos relacionales",
    ],
  },
  {
    id: "tiendas-virtuales",
    title: "Tiendas Virtuales (E-Commerce)",
    shortDesc:
      "Vende tus productos las 24 horas en todo el país con pagos en línea seguros.",
    description:
      "Lleva tu catálogo físico al canal digital con una tienda propia, autoadministrable y sin comisiones ocultas por venta, lista para recibir pagos nacionales.",
    features: [
      "Catálogo de productos con filtros, categorías y control de stock",
      "Integración con pasarelas de pago (Wompi, Mercado Pago, PayU)",
      "Notificaciones automáticas de pedidos y seguimiento",
      "Panel sencillo para actualizar precios e inventario sin saber programar",
    ],
  },
];

export const projectsData = [
  {
    slug: "sigea",
    title: "SIGEA",
    subtitle: "Sistema de Gestión Integral de Eventos Académicos",
    status: "Proyecto de equipo",
    description:
      "Plataforma para administrar eventos académicos de principio a fin: inscripciones, programación y seguimiento de participantes. Backend en Spring Boot con PostgreSQL y frontend publicado en GitHub Pages.",
    tags: ["Java 21", "Spring Boot", "PostgreSQL", "React"],
    repoUrl: "https://github.com/sigea-team/sigea-backend",
    demoUrl: "https://sigea-team.github.io/sigea-front/",
  },
  {
    slug: "ral-roadmaps",
    title: "RAL",
    subtitle: "Roadmaps And Lectures",
    status: "Proyecto personal",
    description:
      "Aplicación personal para organizar roadmaps de lectura: rutas de estudio, lecturas por etapa y seguimiento del progreso.",
    tags: [],
    repoUrl: "https://github.com/JimmyDVO0823/RAL-RoadmapsAndLecture",
    demoUrl: "",
  },
  {
    slug: "the-academic",
    title: "The Academic",
    subtitle: "Proyecto de programación web",
    status: "Proyecto de formación",
    description:
      "Proyecto de programación web con frontend en Vite y backend propio. Un ejercicio completo de estructura, maquetación y conexión de datos.",
    tags: ["React", "Vite", "Backend"],
    repoUrl: "https://github.com/JimmyDVO0823/tuto_vista",
    demoUrl: "",
  },
];

export const processData = [
  {
    step: "01",
    title: "Diagnóstico y Alcance",
    description:
      "Analizamos cómo opera tu negocio hoy, identificamos qué procesos frenan tu crecimiento y definimos la solución exacta que necesitas.",
  },
  {
    step: "02",
    title: "Propuesta Clara",
    description:
      "Te entregamos un plan transparente con funcionalidades detalladas, tiempos de entrega reales e inversión cerrada sin sorpresas.",
  },
  {
    step: "03",
    title: "Desarrollo con Avances",
    description:
      "Construimos tu plataforma por etapas y te mostramos entregas funcionales cada semana para validar que todo marche según lo esperado.",
  },
  {
    step: "04",
    title: "Lanzamiento y Soporte",
    description:
      "Publicamos tu proyecto en la nube, capacitamos a tu equipo para usarlo con facilidad y te acompañamos con soporte técnico continuo.",
  },
];

export const aboutData = {
  title: "Quiénes Somos",
  subtitle: "Ingeniería práctica enfocada en resultados reales para empresas y emprendimientos.",
  paragraphs: [
    "NorteDevs es un estudio de desarrollo de software conformado por ingenieros apasionados por construir herramientas tecnológicas claras, estables y fáciles de usar.",
    "Entendemos que la tecnología no debe ser un gasto complejo, sino una inversión que te ayude a ganar visibilidad en el mercado, ahorrar horas de trabajo operativo y proyectar una imagen profesional frente a tus clientes.",
  ],
  highlights: [
    { label: "Código Limpio", value: "Estándares modernos y escalables" },
    { label: "Comunicación Directa", value: "Trato sin intermediarios con los desarrolladores" },
    { label: "Acompañamiento", value: "Soporte y evolución continua posentrega" },
  ],
  stack: [
    { name: "React", category: "Frontend" },
    { name: "Tailwind CSS", category: "UI / Diseño" },
    { name: "JavaScript", category: "Lenguaje" },
    { name: "Java", category: "Backend" },
    { name: "Spring Boot", category: "Arquitectura API" },
    { name: "PostgreSQL", category: "Base de Datos" },
  ],
};

export const teamData = [
  {
    id: "jimmy",
    name: "Jimmy D'Franco Velandia Orozco",
    role: "Co-Founder & Full-Stack Developer",
    bio: "Enfocado en arquitectura de software, desarrollo de interfaces modernas y diseño de soluciones orientadas a resultados de negocio.",
    github: "https://github.com/JimmyDVO0823",
    linkedin: "", // Agregar enlace cuando esté listo
  },
  {
    id: "juan-jose",
    name: "Juan José Vera Arciniegas",
    role: "Co-Founder & Full-Stack Developer",
    bio: "Especializado en lógica de negocio, construcción de servicios backend robustos y modelado de bases de datos.",
    github: "https://github.com/juan41565",
    linkedin: "",
  },
  {
    id: "william",
    name: "William Camilo Igor Cely Urbina",
    role: "Co-Founder & Full-Stack Developer",
    bio: "Enfocado en integración de sistemas, experiencia de usuario y despliegue confiable de aplicaciones en la nube.",
    github: "https://github.com/Rookie700",
    linkedin: "",
  },
];

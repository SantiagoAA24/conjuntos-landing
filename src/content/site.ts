function siteUrlFromEnv(): string {
  const raw = import.meta.env.VITE_SITE_URL
  if (!raw || raw.trim() === '') {
    return 'https://[DOMINIO]'
  }
  return raw.replace(/\/$/, '')
}

export const site = {
  nombre: 'Conjuntos',
  eslogan: 'La app para conjuntos residenciales y edificios en Colombia.',
  url: siteUrlFromEnv(),
  dominio: 'https://santiagoaa24.github.io/conjuntos-landing',  //
  precio: '1.990.000 COP',  //
  condicionesPiloto: 'Piloto de 4 semanas. Sin permanencia. El precio se confirma en la demo.',  //
  correo: 'santiago.acevedo.m24@gmail.com',  //
  whatsapp: '3143910901',  //
  razonSocial: 'Propizonta',  //
  nit: '1234567890',  //
  plazoRespuesta: '24 horas',  //
  privacidadRevisada: true,
  ui: {
    saltarAlContenido: 'Saltar al contenido',
    ingresar: 'Ingresar',
    solicitarDemo: 'Solicitar demo',
    volverAlInicio: 'Volver al inicio',
    politicaPrivacidad: 'Política de privacidad',
    producto: 'Producto',
    legal: 'Legal',
    contacto: 'Contacto',
    paginaNoEncontrada: 'Página no encontrada',
    volverAlInicioCta: 'Ir al inicio',
  },
  nav: {
    links: [
      { label: 'Producto', href: '/#producto' },
      { label: 'Cómo funciona', href: '/#como' },
      { label: 'Seguridad', href: '/#seguridad' },
      { label: 'Piloto', href: '/#piloto' },
      { label: 'Preguntas', href: '/#faq' },
    ],
  },
  footer: {
    producto: [
      { label: 'Módulos', href: '/#producto' },
      { label: 'Cómo funciona', href: '/#como' },
      { label: 'Piloto', href: '/#piloto' },
    ],
    copyright: (razonSocial: string, nit: string) =>
      `© 2026 ${razonSocial} · NIT ${nit}`,
  },
  pages: {
    home: {
      h1: 'Inicio',
      path: '/',
      seo: {
        title: 'Conjuntos — Administra tu conjunto en un solo lugar',
        description:
          'Avisos, cobro, pago, reservas, portería con QR y paquetes en una app para conjuntos y edificios en Colombia.',
      },
    },
    demo: {
      h1: 'Solicitar demo',
      path: '/demo',
      seo: {
        title: 'Solicitar demo — Conjuntos',
        description:
          'Agenda una demostración de 30 minutos y mira la app con los datos de tu conjunto. Sin compromiso.',
      },
    },
    gracias: {
      h1: 'Recibimos tu solicitud.',
      path: '/gracias',
      seo: {
        title: 'Solicitud recibida — Conjuntos',
        description:
          'Recibimos tu solicitud de demo. Te escribiremos para acordar la fecha.',
        noindex: true,
      },
    },
    privacidad: {
      h1: 'Política de privacidad',
      path: '/privacidad',
      seo: {
        title: 'Política de privacidad — Conjuntos',
        description:
          'Cómo tratamos los datos personales en Conjuntos conforme a la Ley 1581 de 2012.',
      },
    },
    notFound: {
      h1: 'Página no encontrada',
      path: '/404',
      body: 'La página que buscas no existe o fue movida. Si necesitas ayuda, escríbenos:',
      seo: {
        title: 'Página no encontrada — Conjuntos',
        description: 'La página que buscas no existe o fue movida.',
        noindex: true,
      },
    },
  },
} as const

export type Site = typeof site

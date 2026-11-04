import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  CalendarCheck,
  Clock,
  CreditCard,
  Eye,
  FileText,
  ListChecks,
  Lock,
  Megaphone,
  Shield,
  ShieldCheck,
  Table2,
  Users,
  Wrench,
} from 'lucide-react'
import carteraImg from '@/assets/app/A2-1-Cartera.webp'
import resumenImg from '@/assets/app/R2-1-Resumen.webp'
import comprobanteImg from '@/assets/app/R2-3-Comprobante.webp'
import comunicadoImg from '@/assets/app/R3-2-Detalle-de-comunicado.webp'
import { site } from '@/content/site'

export type HomeCta = {
  label: string
  href: string
}

export type HomePhone = {
  src: string
  alt: string
  width: number
  height: number
}

export type TrustItem = {
  icon: LucideIcon
  label: string
}

export type ProblemCard = {
  label: string
  title: string
  body: string
}

export type SolutionFeature = {
  icon: LucideIcon
  title: string
  body: string
}

export type HowItWorksStep = {
  n: number
  title: string
  body: string
}

export type RoleCard = {
  icon: LucideIcon
  title: string
  summary: string
  bullets: string[]
}

export type SecurityItem = {
  icon: LucideIcon
  title: string
  body: string
}

export type PilotWeek = {
  pill: string
  title: string
  body: string
}

export type FaqItem = {
  id: string
  question: string
  answer: string
}

export const hero = {
  pill: 'Para propiedad horizontal en Colombia',
  h1: 'Tu conjunto, en un solo lugar: avisos, cobro, pago en línea y solicitudes.',
  lead: 'Deja atrás los grupos de WhatsApp y las hojas de Excel. Cada comunicado, cada pago y cada solicitud queda registrado, y todos ven lo que les corresponde.',
  primaryCta: {
    label: 'Solicitar demo',
    href: '/demo',
  } satisfies HomeCta,
  secondaryCta: {
    label: 'Ver cómo funciona',
    href: '#como',
  } satisfies HomeCta,
  footnote:
    'Piloto de cuatro semanas con acompañamiento. Sin tarjeta para empezar.',
  phones: [
    {
      src: resumenImg,
      alt: 'Pantalla Resumen de la app Conjuntos con saldo a pagar y botón Pagar',
      width: 390,
      height: 844,
    },
    {
      src: comunicadoImg,
      alt: 'Pantalla Detalle de comunicado de la app Conjuntos',
      width: 390,
      height: 844,
    },
  ] satisfies [HomePhone, HomePhone],
}

export const trustItems: TrustItem[] = [
  { icon: Building2, label: 'Hecho para propiedad horizontal' },
  { icon: CreditCard, label: 'Pagos con Wompi' },
  { icon: ShieldCheck, label: 'Datos según Ley 1581 de 2012' },
  { icon: Clock, label: 'Acompañamiento en el piloto' },
]

export const problem = {
  eyebrow: 'El problema',
  title: 'Administrar un conjunto no debería ser perseguir información.',
  description:
    'Hoy el cobro, los avisos y las solicitudes viven en lugares distintos. Nadie sabe con certeza qué se pagó, qué se leyó ni qué quedó pendiente.',
  cards: [
    {
      label: 'Administración',
      title: 'Cobrar es perseguir.',
      body: 'Excel, consignaciones y comprobantes que llegan por chat. Conciliar toma horas cada mes.',
    },
    {
      label: 'Residentes',
      title: 'No sé cuánto debo.',
      body: 'Avisos perdidos entre mensajes y la duda de si el pago realmente quedó registrado.',
    },
    {
      label: 'Consejo',
      title: 'Informes a pedido.',
      body: 'Para saber cómo va la cartera o las solicitudes hay que pedírselo a la administración y esperar.',
    },
  ] satisfies ProblemCard[],
}

export const solution = {
  eyebrow: 'La solución',
  title: 'Un solo lugar para comunicar, cobrar y dar respuesta.',
  description:
    'Esto es lo que ya funciona hoy en la app, para residentes, administración y consejo.',
  features: [
    {
      icon: Megaphone,
      title: 'Comunicados con lectura confirmada',
      body: 'Publica avisos por audiencia y sabe quién los leyó, sin perseguir a nadie.',
    },
    {
      icon: CreditCard,
      title: 'Pago en línea',
      body: 'PSE, Nequi, Daviplata o tarjeta. El pago se aplica solo y llega el comprobante.',
    },
    {
      icon: Table2,
      title: 'Cobro mensual y cuotas extraordinarias',
      body: 'Genera el cobro de todo el conjunto de una vez, con mora calculada.',
    },
    {
      icon: ListChecks,
      title: 'Cartera y conciliación',
      body: 'Estado de cuenta por unidad y cierre del mes con todo registrado.',
    },
    {
      icon: Wrench,
      title: 'Solicitudes con seguimiento',
      body: 'Cada solicitud tiene estado, responsable y conversación. Nada se pierde en el chat.',
    },
    {
      icon: CalendarCheck,
      title: 'Mantenimiento preventivo',
      body: 'Calendario con recordatorios para que lo importante no se venza.',
    },
  ] satisfies SolutionFeature[],
  comingSoon: {
    label: 'En construcción',
    items: [
      'Reservas de zonas comunes',
      'Visitantes y portería',
      'Paquetes',
      'Asambleas',
    ],
    footnote: 'Los verás en la app cuando estén listos.',
  },
}

export const howItWorks = {
  eyebrow: 'Cómo funciona',
  title: 'Un mes completo, sin salir de la app.',
  steps: [
    {
      n: 1,
      title: 'Genera el cobro',
      body: 'La administración crea el cobro o lo reparte por coeficiente.',
    },
    {
      n: 2,
      title: 'Avisa',
      body: 'Cada residente recibe la notificación y ve su saldo.',
    },
    {
      n: 3,
      title: 'Paga en línea',
      body: 'PSE, Nequi, Daviplata o tarjeta.',
    },
    {
      n: 4,
      title: 'Se aplica solo',
      body: 'El pago llega a la deuda y el comprobante, al correo.',
    },
    {
      n: 5,
      title: 'Concilia y cierra',
      body: 'Resumen del mes y todo registrado.',
    },
  ] satisfies HowItWorksStep[],
  footnote:
    'Queda registrado quién pagó, cuánto, cuándo y por qué medio.',
  desktop: {
    src: carteraImg,
    alt: 'Pantalla Cartera de la app Conjuntos con listado de unidades y saldos',
    width: 1440,
    height: 900,
  } satisfies HomePhone,
  mobile: {
    src: comprobanteImg,
    alt: 'Pantalla Comprobante de pago exitoso de la app Conjuntos',
    width: 390,
    height: 844,
  } satisfies HomePhone,
}

export const roles = {
  eyebrow: 'Para cada persona',
  title: 'Cada quien ve lo que le corresponde.',
  cards: [
    {
      icon: Users,
      title: 'Residente',
      summary: 'Todo lo de su unidad en el celular.',
      bullets: [
        'Ve cuánto debe y paga en línea',
        'Recibe comunicados y confirma lectura',
        'Crea solicitudes y las sigue',
        'Descarga sus comprobantes',
      ],
    },
    {
      icon: Building2,
      title: 'Administración',
      summary: 'Un panel para operar el conjunto.',
      bullets: [
        'Cobra y concilia con menos trabajo',
        'Publica avisos por audiencia',
        'Atiende solicitudes con responsable',
        'Programa mantenimientos',
      ],
    },
    {
      icon: Eye,
      title: 'Consejo',
      summary: 'Información al día, sin pedirla.',
      bullets: [
        'Consulta la cartera cuando quiera',
        'Ve el estado de las solicitudes',
        'Accede al registro de actividad',
        'Decide con datos',
      ],
    },
  ] satisfies RoleCard[],
}

export const security = {
  eyebrow: 'Confianza',
  title: 'La información de tu conjunto es de tu conjunto.',
  description:
    'Manejamos datos personales y dinero de la comunidad. Por eso la seguridad y la transparencia son parte del producto, no un complemento.',
  items: [
    {
      icon: Lock,
      title: 'Cada conjunto, aislado',
      body: 'Un conjunto nunca ve datos de otro.',
    },
    {
      icon: ShieldCheck,
      title: 'Datos personales protegidos',
      body: 'Autorización explícita y tratamiento según la Ley 1581.',
    },
    {
      icon: FileText,
      title: 'Acciones registradas',
      body: 'Quedan guardadas las acciones sensibles, con quién y cuándo.',
    },
    {
      icon: Shield,
      title: 'Acceso seguro',
      body: 'Verificación en dos pasos para administradores.',
    },
  ] satisfies SecurityItem[],
  privacyBefore: 'Tratamiento de datos conforme a la Ley 1581 de 2012. ',
  privacyLinkLabel: 'Lee nuestra política de privacidad.',
  privacyHref: '/privacidad',
}

export const pilot = {
  eyebrow: 'Cómo empezar',
  title: 'Pruébalo en tu conjunto durante cuatro semanas.',
  description:
    'Te acompañamos desde la configuración hasta el primer cobro, y decides con datos reales.',
  weeks: [
    {
      pill: 'Semana 1',
      title: 'Configuración',
      body: 'Cargamos unidades y residentes contigo y definimos los cobros.',
    },
    {
      pill: 'Semana 2',
      title: 'Residentes entran',
      body: 'Invitamos a la comunidad y publicas los primeros comunicados.',
    },
    {
      pill: 'Semana 3',
      title: 'Primer cobro',
      body: 'Generas el cobro del mes y los residentes pagan en línea.',
    },
    {
      pill: 'Semana 4',
      title: 'Evaluación',
      body: 'Revisamos resultados juntos y decides cómo seguir.',
    },
  ] satisfies PilotWeek[],
}

export const pricing = {
  title: 'Un precio claro, por unidad del conjunto.',
  description:
    'Sin letra pequeña. Las comisiones del medio de pago las define Wompi y se informan antes de activar los pagos.',
  period: 'por unidad al mes',
  perks: [
    'Todos los módulos disponibles hoy',
    'Acompañamiento en la puesta en marcha',
    'Actualizaciones incluidas',
  ],
  cta: {
    label: 'Hablemos de tu conjunto',
    href: '/demo',
  } satisfies HomeCta,
}

export const faq = {
  title: 'Preguntas frecuentes',
  items: [
    {
      id: 'faq-empezar',
      question: '¿Qué necesita mi conjunto para empezar?',
      answer:
        'Una lista de unidades y residentes y los datos de cobro. Cargamos contigo el directorio y configuramos la app durante el piloto.',
    },
    {
      id: 'faq-pagos',
      question: '¿Cómo pagan los residentes la administración?',
      answer:
        'En línea, con PSE, Nequi, Daviplata o tarjeta, a través de Wompi. El pago se aplica solo a la deuda y el residente recibe su comprobante por correo. Las comisiones las define Wompi.',
    },
    {
      id: 'faq-seguridad',
      question: '¿Mis datos están seguros?',
      answer:
        'Cada conjunto ve únicamente su información. Los datos personales se tratan conforme a la Ley 1581 de 2012, con autorización explícita del residente. No usamos biometría.',
    },
    {
      id: 'faq-modulos',
      question: '¿Y las reservas, los visitantes, los paquetes y las asambleas?',
      answer:
        'Están en construcción y llegarán a la app por etapas. El piloto no depende de ellos: empiezas con comunicados, cobro, pagos y solicitudes.',
    },
    {
      id: 'faq-piloto',
      question: '¿Cuánto cuesta y cuánto dura el piloto?',
      answer: `El piloto dura cuatro semanas con acompañamiento. El precio por unidad y las condiciones los conversamos en la demo: ${site.precio} y ${site.condicionesPiloto}.`,
    },
  ] satisfies FaqItem[],
}

export const finalCta = {
  title: 'Lleva tu conjunto a un solo lugar.',
  description:
    'Agenda una demo de 30 minutos y mira la app con los datos de tu propio conjunto.',
  cta: {
    label: site.ui.solicitarDemo,
    href: '/demo',
  } satisfies HomeCta,
}

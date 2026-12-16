import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  Clock,
  CreditCard,
  DoorOpen,
  Eye,
  FileText,
  KeyRound,
  LayoutDashboard,
  Lock,
  Megaphone,
  Palette,
  Shield,
  ShieldCheck,
  Table2,
  Users,
  Wrench,
} from 'lucide-react'
import carteraImg from '@/assets/app/A2-1-Cartera.webp'
import panelImg from '@/assets/app/panel-administracion.webp'
import paquetesImg from '@/assets/app/paquetes-por-recoger.webp'
import porteriaImg from '@/assets/app/porteria-escaneo-qr.webp'
import resumenImg from '@/assets/app/R2-1-Resumen.webp'
import comprobanteImg from '@/assets/app/R2-3-Comprobante.webp'
import comunicadoImg from '@/assets/app/R3-2-Detalle-de-comunicado.webp'
import reservasImg from '@/assets/app/reservas-mis-reservas.webp'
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

export type HowItWorksMilestone = {
  n: number
  title: string
  body: string
}

export type HowItWorksPhase = {
  title: string
  items: HowItWorksMilestone[]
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
  h1: 'Tu conjunto, en un solo lugar: avisos, cobro, reservas, portería y paquetes.',
  lead: 'Deja atrás WhatsApp y Excel. Comunicados, pagos, reservas, portería con QR y paquetes quedan registrados; cada quien ve lo suyo.',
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
      alt: 'Pantalla Resumen de la app Propizona con saldo a pagar y botón Pagar',
      width: 390,
      height: 844,
    },
    {
      src: comunicadoImg,
      alt: 'Pantalla Detalle de comunicado de la app Propizona',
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
    'Módulos base siempre incluidos, otros que activas por conjunto, y apariencia a la medida de tu comunidad.',
  features: [
    {
      icon: KeyRound,
      title: 'Ingreso y roles',
      body: 'Cada persona entra con su rol y ve solo lo que le corresponde.',
    },
    {
      icon: Users,
      title: 'Unidades y residentes',
      body: 'Directorio del conjunto con unidades, residentes y datos al día.',
    },
    {
      icon: Megaphone,
      title: 'Comunicados',
      body: 'Publica avisos por audiencia y sabe quién los leyó, sin perseguir a nadie.',
    },
    {
      icon: Table2,
      title: 'Cobro y cartera',
      body: 'Cobro mensual, cuotas extraordinarias, estado de cuenta y conciliación.',
    },
    {
      icon: CreditCard,
      title: 'Pago en línea',
      body: 'PSE, Nequi, Daviplata o tarjeta. El pago se aplica solo y llega el comprobante.',
    },
    {
      icon: Wrench,
      title: 'PQRS y mantenimiento',
      body: 'Solicitudes con seguimiento y calendario de mantenimiento preventivo.',
    },
    {
      icon: LayoutDashboard,
      title: 'Panel',
      body: 'Resumen del conjunto para operar el día a día desde un solo lugar.',
    },
    {
      icon: FileText,
      title: 'Documentos y contactos',
      body: 'Documentos del conjunto y directorio de contactos a la mano.',
    },
  ] satisfies SolutionFeature[],
  activatable: {
    label: 'Activables por conjunto',
    items: [
      'Reservas de zonas comunes',
      'Portería y visitantes (QR)',
      'Paquetes',
      'Emergencias y novedades de portería',
    ],
    footnote: 'Se activan según lo que necesite tu conjunto.',
  },
  appearance: {
    icon: Palette,
    title: 'Modo claro u oscuro y color principal',
    body: 'Cada conjunto elige el modo de la app y su color principal.',
  } satisfies SolutionFeature,
  shots: [
    {
      src: panelImg,
      alt: 'Panel de administración de Propizona con recaudo, cartera, solicitudes y reservas del día',
      width: 960,
      height: 600,
    },
    {
      src: reservasImg,
      alt: 'Pantalla Mis reservas de la app Propizona con reservas próximas de zonas comunes',
      width: 390,
      height: 844,
    },
    {
      src: porteriaImg,
      alt: 'Escáner de código QR de portería en la app Propizona para validar invitaciones de visitantes',
      width: 390,
      height: 844,
    },
    {
      src: paquetesImg,
      alt: 'Pantalla Paquetes de la app Propizona con listado de paquetes por recoger en portería',
      width: 390,
      height: 844,
    },
  ] satisfies HomePhone[],
}

export const howItWorks = {
  eyebrow: 'Cómo funciona',
  title: 'El recorrido del producto, en tres fases.',
  description:
    'Trece hitos que cubren la base, la operación diaria y la portería con la comunidad.',
  phases: [
    {
      title: 'Base',
      items: [
        {
          n: 1,
          title: 'Ingreso y roles',
          body: 'Acceso con roles para residente, administración y consejo.',
        },
        {
          n: 2,
          title: 'Unidades y residentes',
          body: 'Directorio del conjunto listo para operar.',
        },
        {
          n: 3,
          title: 'Panel',
          body: 'Vista general para seguir el día a día.',
        },
        {
          n: 4,
          title: 'Documentos y contactos',
          body: 'Archivos y contactos del conjunto en un solo lugar.',
        },
        {
          n: 5,
          title: 'Apariencia',
          body: 'Modo claro u oscuro y color principal elegible.',
        },
      ],
    },
    {
      title: 'Operación diaria',
      items: [
        {
          n: 6,
          title: 'Comunicados',
          body: 'Avisos por audiencia con lectura confirmada.',
        },
        {
          n: 7,
          title: 'Cobro y cartera',
          body: 'Cobros, mora, estados de cuenta y conciliación.',
        },
        {
          n: 8,
          title: 'Pago en línea',
          body: 'PSE, Nequi, Daviplata o tarjeta, con comprobante.',
        },
        {
          n: 9,
          title: 'PQRS y mantenimiento',
          body: 'Solicitudes con seguimiento y mantenimientos programados.',
        },
      ],
    },
    {
      title: 'Portería y comunidad',
      items: [
        {
          n: 10,
          title: 'Reservas de zonas comunes',
          body: 'Reservas de espacios comunes del conjunto.',
        },
        {
          n: 11,
          title: 'Portería y visitantes (QR)',
          body: 'Control de visitantes con acceso por QR.',
        },
        {
          n: 12,
          title: 'Paquetes',
          body: 'Registro y entrega de paquetes en portería.',
        },
        {
          n: 13,
          title: 'Emergencias y novedades de portería',
          body: 'Novedades y emergencias reportadas desde portería.',
        },
      ],
    },
  ] satisfies HowItWorksPhase[],
  footnote:
    'Los módulos base van incluidos; los de portería y comunidad se activan por conjunto.',
  desktop: {
    src: carteraImg,
    alt: 'Pantalla Cartera de la app Propizona con listado de unidades y saldos',
    width: 1440,
    height: 900,
  } satisfies HomePhone,
  mobile: {
    src: comprobanteImg,
    alt: 'Pantalla Comprobante de pago exitoso de la app Propizona',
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
        'Reserva zonas comunes e invita visitas',
        'Recibe avisos de paquetes',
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
        'Aprueba reservas y revisa la bitácora',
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
    {
      icon: DoorOpen,
      title: 'Portería',
      summary:
        'Registra visitas, paquetes y novedades desde el celular, valida invitaciones con código QR y puede avisar al instante de una emergencia.',
      bullets: [
        'Registra visitas, paquetes y novedades',
        'Valida invitaciones con código QR',
        'Avisa al instante de una emergencia',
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
      body: 'Cada conjunto ve solo su información, comprobado con pruebas automáticas de aislamiento.',
    },
    {
      icon: ShieldCheck,
      title: 'Datos personales protegidos',
      body: 'Autorización explícita y tratamiento según la Ley 1581. El teléfono del residente solo se muestra a la portería si él lo autoriza.',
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
      body: 'Cargamos unidades y residentes contigo, activamos los módulos que el conjunto va a usar desde el primer día y la portería recibe una capacitación corta. Definimos los cobros.',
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
    'Módulos base incluidos; activables por conjunto',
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
      id: 'faq-incluye',
      question: '¿Qué incluye la app hoy?',
      answer:
        'Comunicados, cobro y pago en línea, PQRS, reservas de zonas comunes, portería con código QR, paquetes, emergencias, panel, documentos y contactos. Cada conjunto activa solo los módulos que necesita. Las asambleas y votaciones llegarán más adelante.',
    },
    {
      id: 'faq-porteria',
      question: '¿Los módulos de portería son obligatorios?',
      answer:
        'No. Reservas, portería, paquetes y emergencias se activan por conjunto.',
    },
    {
      id: 'faq-piloto',
      question: '¿Cuánto cuesta y cuánto dura el piloto?',
      answer: `El piloto dura cuatro semanas con acompañamiento. Se activan los módulos que el conjunto va a usar desde el primer día y la portería recibe una capacitación corta. El precio por unidad y las condiciones los conversamos en la demo: ${site.precio} y ${site.condicionesPiloto}.`,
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

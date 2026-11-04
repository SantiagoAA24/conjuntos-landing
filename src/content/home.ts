import type { LucideIcon } from 'lucide-react'
import {
  Building2,
  Clock,
  CreditCard,
  ShieldCheck,
} from 'lucide-react'
import resumenImg from '@/assets/app/R2-1-Resumen.webp'
import comunicadoImg from '@/assets/app/R3-2-Detalle-de-comunicado.webp'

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

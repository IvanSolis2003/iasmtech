import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'
import { getResend } from '@/lib/resend'
import { LIMITES as LIMITES_DE_INTENTOS, anotarIntento, ipDelCliente } from '@/lib/limites'
import { type ServiceType } from '@/types'

interface ContactBody {
  name: string
  email: string
  phone?: string
  serviceType: ServiceType
  message: string
  sitioWeb?: string
}

const SERVICE_LABELS: Record<ServiceType, string> = {
  SITIO_WEB: 'Sitio Web',
  ECOMMERCE: 'Tienda Online',
  APP_MOVIL: 'App Móvil',
  SISTEMA_MEDIDA: 'Sistema a Medida',
  AUTOMATIZACION: 'Automatización',
  OTRO: 'Otro',
}

const VALID_SERVICE_TYPES: ServiceType[] = [
  'SITIO_WEB', 'ECOMMERCE', 'APP_MOVIL', 'SISTEMA_MEDIDA', 'AUTOMATIZACION', 'OTRO',
]

const LIMITES = { name: 100, email: 254, phone: 30, message: 5000 }
const MAX_POR_EMAIL_AL_DIA = 3
const MAX_TOTAL_POR_HORA = 20
const HORA_MS = 60 * 60 * 1000

function escaparHtml(texto: string): string {
  return texto
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;')
}

async function superaLimite(email: string): Promise<boolean> {
  const ahora = Date.now()
  const [porEmail, total] = await Promise.all([
    prisma.contact.count({ where: { email, createdAt: { gte: new Date(ahora - 24 * HORA_MS) } } }),
    prisma.contact.count({ where: { createdAt: { gte: new Date(ahora - HORA_MS) } } }),
  ])
  return porEmail >= MAX_POR_EMAIL_AL_DIA || total >= MAX_TOTAL_POR_HORA
}

export async function POST(req: NextRequest) {
  try {
    const body: ContactBody = await req.json()
    const { name, email, phone, serviceType, message, sitioWeb } = body

    if (sitioWeb) {
      return NextResponse.json({ success: true })
    }

    if (!name || name.trim().length < 2) {
      return NextResponse.json({ success: false, error: 'Nombre inválido (mínimo 2 caracteres)' }, { status: 400 })
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ success: false, error: 'Email inválido' }, { status: 400 })
    }
    if (!serviceType || !VALID_SERVICE_TYPES.includes(serviceType)) {
      return NextResponse.json({ success: false, error: 'Tipo de servicio inválido' }, { status: 400 })
    }
    if (!message || message.trim().length < 10) {
      return NextResponse.json({ success: false, error: 'Mensaje demasiado corto (mínimo 10 caracteres)' }, { status: 400 })
    }

    if (
      name.length > LIMITES.name ||
      email.length > LIMITES.email ||
      (phone && phone.length > LIMITES.phone) ||
      message.length > LIMITES.message
    ) {
      return NextResponse.json({ success: false, error: 'Uno de los campos supera el largo permitido' }, { status: 400 })
    }
    if (
      (await superaLimite(email.trim().toLowerCase())) ||
      !(await anotarIntento(`contacto:ip:${ipDelCliente(req.headers)}`, LIMITES_DE_INTENTOS.contactoPorIp))
    ) {
      return NextResponse.json({ success: false, error: 'Demasiados mensajes. Inténtalo más tarde' }, { status: 429 })
    }

    const contact = await prisma.contact.create({
      data: {
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone?.trim() || null,
        serviceType,
        message: message.trim(),
      },
    })

    if (process.env.RESEND_API_KEY) {
      await getResend().emails.send({
        from: process.env.RESEND_FROM_EMAIL ?? 'contacto@iasmtech.com',
        to: process.env.RESEND_TO_EMAIL ?? 'ivan.solis20.m@gmail.com',
        subject: `Nuevo contacto: ${SERVICE_LABELS[serviceType]} — ${name}`,
        html: `
          <h2>Nuevo mensaje de contacto</h2>
          <p><strong>Nombre:</strong> ${escaparHtml(name)}</p>
          <p><strong>Email:</strong> ${escaparHtml(email)}</p>
          ${phone ? `<p><strong>Teléfono:</strong> ${escaparHtml(phone)}</p>` : ''}
          <p><strong>Servicio:</strong> ${SERVICE_LABELS[serviceType]}</p>
          <p><strong>Mensaje:</strong></p>
          <p>${escaparHtml(message).replace(/\n/g, '<br>')}</p>
        `,
      })
    }

    return NextResponse.json({ success: true, id: contact.id })
  } catch {
    return NextResponse.json({ success: false, error: 'Error interno del servidor' }, { status: 500 })
  }
}

import { prisma } from './prisma'

interface Limite {
  maximo: number
  minutos: number
}

export const LIMITES = {
  entrarPorIp: { maximo: 8, minutos: 15 },
  entrarPorCorreo: { maximo: 30, minutos: 15 },
  contactoPorIp: { maximo: 5, minutos: 60 },
} as const satisfies Record<string, Limite>

const MINUTOS_GUARDADOS = Math.max(...Object.values(LIMITES).map((limite) => limite.minutos))

function desde(minutos: number): Date {
  return new Date(Date.now() - minutos * 60 * 1000)
}

async function contarIntentos(clave: string, limite: Limite): Promise<number> {
  return prisma.intento.count({ where: { clave, createdAt: { gte: desde(limite.minutos) } } })
}

export function ipDelCliente(cabeceras: Headers): string {
  return cabeceras.get('x-forwarded-for')?.split(',')[0]?.trim() || 'ip-desconocida'
}

export async function anotarIntento(clave: string, limite: Limite): Promise<boolean> {
  if ((await contarIntentos(clave, limite)) >= limite.maximo) return false

  await prisma.intento.deleteMany({ where: { createdAt: { lt: desde(MINUTOS_GUARDADOS) } } })
  await prisma.intento.create({ data: { clave } })

  return (await contarIntentos(clave, limite)) <= limite.maximo
}

export async function olvidarIntentos(claves: string[]): Promise<void> {
  await prisma.intento.deleteMany({ where: { clave: { in: claves } } })
}

import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

const iasocial = {
  title: 'IAsocial — Contenido para Redes Sociales con IA',
  description: 'Plataforma que genera carruseles para redes sociales con IA. El cliente los revisa, pide cambios y los aprueba desde su propio portal.',
  longDesc: 'Aplicación en Next.js 15 con PostgreSQL vía Drizzle ORM, desplegada en Cloud Run con GitHub Actions. Reúne una demo pública, un portal del cliente y un panel de administración. n8n genera cada carrusel con Gemini y lo convierte en imágenes con Gotenberg.',
  techStack: ['Next.js 15', 'n8n', 'Gemini API', 'PostgreSQL', 'Drizzle ORM', 'TypeScript', 'Cloud Run'],
  category: 'AUTOMATIZACION' as const,
  imageUrl: '/assets/iasocial.webp',
  projectUrl: 'https://iasocial.iasmtech.com',
}

const DESTACADOS = 4

const orden = [
  iasocial.title,
  'Sistema de Gestión de Activos',
  'Vidriería Demo — Cotizador y Panel Autogestionable',
  'Davielle Orfebres — E-commerce de Joyería',
  'E-Shop Multivendedor',
  'RutinIA — App de Entrenamiento Inteligente',
  'Salón Bella — Reservas Online',
  'FamilyTasks',
  'Bóveda Personal — Gestor Seguro de Credenciales',
]

async function main() {
  await prisma.$transaction(async (tx) => {
    const existente = await tx.project.findFirst({ where: { projectUrl: iasocial.projectUrl } })
    if (existente) {
      await tx.project.update({ where: { id: existente.id }, data: iasocial })
    } else {
      await tx.project.create({ data: iasocial })
    }

    for (const [indice, title] of Array.from(orden.entries())) {
      const { count } = await tx.project.updateMany({
        where: { title },
        data: { order: indice + 1, featured: indice < DESTACADOS },
      })
      if (count !== 1) throw new Error(`Se esperaba 1 proyecto con el título "${title}" y hay ${count}`)
    }
  }, { timeout: 30000 })

  console.log('Proyectos destacados actualizados')
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())

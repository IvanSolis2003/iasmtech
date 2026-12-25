import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import CtaSection from '@/components/sections/CtaSection'
import HowIWorkSection from '@/components/sections/HowIWorkSection'
import JsonLd from '@/components/ui/JsonLd'
import ListaMarcada from '@/components/ui/ListaMarcada'
import MarcoNavegador from '@/components/ui/MarcoNavegador'
import ProjectCard from '@/components/ui/ProjectCard'
import WhatsAppFab from '@/components/ui/WhatsAppFab'
import { prisma } from '@/lib/prisma'
import { servicios } from '@/lib/servicios'
import { enlaceWhatsApp } from '@/lib/whatsapp'

const BASE_URL = 'https://iasmtech.com'
const MAX_PROYECTOS = 2

export const dynamicParams = false

interface Props {
  params: Promise<{ slug: string }>
}

export function generateStaticParams() {
  return servicios.map(({ slug }) => ({ slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const servicio = servicios.find((item) => item.slug === slug)

  if (!servicio) return { title: 'Servicio no encontrado' }

  const title = `${servicio.nombre} para pymes en Chile`

  return {
    title,
    description: servicio.descripcion,
    openGraph: {
      title,
      description: servicio.descripcion,
      url: `/servicios/${slug}`,
      siteName: 'iasmtech',
      locale: 'es_CL',
      type: 'website',
    },
  }
}

export default async function ServicioPage({ params }: Props) {
  const { slug } = await params
  const servicio = servicios.find((item) => item.slug === slug)

  if (!servicio) notFound()

  const projects = servicio.categoria
    ? await prisma.project.findMany({
        where: { category: servicio.categoria },
        orderBy: { order: 'asc' },
        take: MAX_PROYECTOS,
      })
    : []
  const portada = projects.find((project) => project.imageUrl)
  const otros = servicios.filter((item) => item.slug !== slug)

  const jsonLdServicio = {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: servicio.nombre,
    description: servicio.descripcion,
    url: `${BASE_URL}/servicios/${slug}`,
    areaServed: { '@type': 'Country', name: 'Chile' },
    provider: { '@type': 'ProfessionalService', '@id': `${BASE_URL}/#negocio`, name: 'iasmtech', url: BASE_URL },
  }

  const jsonLdRuta = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Inicio', item: BASE_URL },
      { '@type': 'ListItem', position: 2, name: servicio.nombre, item: `${BASE_URL}/servicios/${slug}` },
    ],
  }

  return (
    <>
      <JsonLd datos={jsonLdServicio} />
      <JsonLd datos={jsonLdRuta} />
      <Navbar />
      <Box component="main" sx={{ backgroundColor: 'background.default' }}>
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 10 } }}>
          <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
            <Grid size={{ xs: 12, md: portada ? 6 : 9 }}>
              <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 3 }}>
                {servicio.nombre}
              </Typography>
              <Typography
                variant="h1"
                sx={{ mt: 1, mb: 2.5, fontSize: { xs: '2.1rem', md: '2.8rem' }, lineHeight: 1.15, textWrap: 'balance' }}
              >
                {servicio.encabezado}
              </Typography>
              <Typography variant="body1" color="text.secondary" sx={{ mb: 4, fontSize: '1.1rem', lineHeight: 1.7 }}>
                {servicio.descripcion}
              </Typography>
              <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2.5 }}>
                <Button
                  variant="contained"
                  size="large"
                  href={enlaceWhatsApp(servicio.mensaje)}
                  target="_blank"
                  rel="noopener noreferrer"
                  startIcon={<WhatsAppIcon />}
                  sx={{ px: 3.5, py: 1.5 }}
                >
                  Consultar por WhatsApp
                </Button>
                <Button variant="outlined" size="large" href="/#contacto" sx={{ px: 3.5, py: 1.5 }}>
                  Escribir por el formulario
                </Button>
              </Box>
              <Typography variant="body2" color="text.secondary">
                Primera conversación sin costo · Respuesta en menos de 24 horas
              </Typography>
            </Grid>
            {portada?.imageUrl && (
              <Grid size={{ xs: 12, md: 6 }}>
                <MarcoNavegador
                  src={portada.imageUrl}
                  alt={`Captura de ${portada.title}`}
                  sizes="(max-width: 900px) 100vw, 560px"
                  priority
                />
              </Grid>
            )}
          </Grid>

          <Grid container spacing={3} sx={{ mt: { xs: 5, md: 9 } }}>
            <Grid size={{ xs: 12, md: 6 }}>
              <ListaMarcada titulo="Te sirve si…" items={servicio.situaciones} />
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <ListaMarcada titulo="Qué incluye" items={servicio.incluye} />
            </Grid>
          </Grid>
        </Container>

        <HowIWorkSection />

        {projects.length > 0 && (
          <Container maxWidth="lg" sx={{ pb: { xs: 8, md: 12 } }}>
            <Typography variant="h2" sx={{ mb: 4, fontSize: { xs: '1.8rem', md: '2.2rem' } }}>
              {projects.length > 1 ? 'Proyectos relacionados' : 'Un proyecto relacionado'}
            </Typography>
            <Grid container spacing={3}>
              {projects.map((project) => (
                <Grid size={{ xs: 12, md: 6 }} key={project.id}>
                  <ProjectCard project={project} />
                </Grid>
              ))}
            </Grid>
          </Container>
        )}

        <CtaSection mensaje={servicio.mensaje} />

        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 8 } }}>
          <Typography variant="h2" sx={{ mb: 3, fontSize: { xs: '1.4rem', md: '1.6rem' } }}>
            Otros servicios
          </Typography>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
            {otros.map((item) => (
              <Button key={item.slug} variant="outlined" href={`/servicios/${item.slug}`} endIcon={<ArrowForwardIcon />}>
                {item.nombre}
              </Button>
            ))}
          </Box>
        </Container>
      </Box>
      <Footer />
      <WhatsAppFab mensaje={servicio.mensaje} />
    </>
  )
}

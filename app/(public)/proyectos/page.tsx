import type { Metadata } from 'next'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import ProjectCard from '@/components/ui/ProjectCard'
import WhatsAppFab from '@/components/ui/WhatsAppFab'
import { prisma } from '@/lib/prisma'

export const metadata: Metadata = {
  title: 'Proyectos',
  description: 'Sitios web, tiendas online, apps y sistemas a medida desarrollados por iasmtech, en línea y listos para probar.',
}

export default async function ProyectosPage() {
  const projects = await prisma.project.findMany({ orderBy: { order: 'asc' } })

  return (
    <>
      <Navbar />
      <Box
        component="main"
        sx={{ minHeight: '100vh', backgroundColor: 'background.default', pt: { xs: 4, md: 8 }, pb: { xs: 8, md: 12 } }}
      >
        <Container maxWidth="lg">
          <Box sx={{ mb: { xs: 5, md: 8 } }}>
            <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 3 }}>
              Trabajos
            </Typography>
            <Typography variant="h2" component="h1" sx={{ mt: 1, mb: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}>
              Todos los proyectos
            </Typography>
            <Typography variant="body1" color="text.secondary">
              Sitios, tiendas, apps y sistemas en línea. Los que tienen acceso de prueba puedes recorrerlos por dentro.
            </Typography>
          </Box>
          <Grid container spacing={3}>
            {projects.map((project) => (
              <Grid size={{ xs: 12, md: 6 }} key={project.id}>
                <ProjectCard project={project} />
              </Grid>
            ))}
          </Grid>
        </Container>
      </Box>
      <Footer />
      <WhatsAppFab />
    </>
  )
}

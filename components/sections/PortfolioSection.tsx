import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Container from '@mui/material/Container'
import Grid from '@mui/material/Grid'
import Typography from '@mui/material/Typography'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import ProjectCard from '@/components/ui/ProjectCard'
import { type Project } from '@/types'

const MAX_DESTACADOS = 4

interface PortfolioSectionProps {
  projects: Project[]
}

export default function PortfolioSection({ projects }: PortfolioSectionProps) {
  const destacados = projects.filter((project) => project.featured).slice(0, MAX_DESTACADOS)

  return (
    <Box
      component="section"
      id="proyectos"
      sx={{ py: { xs: 8, md: 12 }, backgroundColor: 'background.paper', position: 'relative', overflow: 'hidden' }}
    >
      <AnimatedBackground orbs={[
        { top: '-15%', right: '-10%', size: 500, color: 'rgba(41,121,255,0.14)', duration: 11 },
        { bottom: '-20%', left: '-10%', size: 420, color: 'rgba(0,229,255,0.08)', duration: 9, delay: 3 },
      ]} gridOpacity={0.04} />
      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
          <Typography variant="overline" sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 3 }}>
            Trabajos
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Proyectos que puedes probar ahora
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 540, mx: 'auto' }}>
            {destacados.length > 0
              ? 'No son maquetas: están en línea y funcionando. Entra, revísalos y pregúntame lo que quieras.'
              : 'Los trabajos se cargarán pronto.'}
          </Typography>
        </Box>

        <Grid container spacing={3}>
          {destacados.map((project) => (
            <Grid size={{ xs: 12, md: 6 }} key={project.id}>
              <ProjectCard project={project} />
            </Grid>
          ))}
        </Grid>

        {projects.length > destacados.length && (
          <Box sx={{ textAlign: 'center', mt: { xs: 4, md: 6 } }}>
            <Button variant="outlined" size="large" href="/proyectos" endIcon={<ArrowForwardIcon />}>
              Ver los {projects.length} proyectos
            </Button>
          </Box>
        )}
      </Container>
    </Box>
  )
}

'use client'

import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Button from '@mui/material/Button'
import Card from '@mui/material/Card'
import Chip from '@mui/material/Chip'
import Typography from '@mui/material/Typography'
import GitHubIcon from '@mui/icons-material/GitHub'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import MarcoNavegador from '@/components/ui/MarcoNavegador'
import { acento } from '@/lib/acentos'
import { type Category, type Project } from '@/types'

const CATEGORIAS: Record<Category, string> = {
  WEB: 'Sitio web',
  ECOMMERCE: 'Tienda online',
  APP_MOVIL: 'App móvil',
  SISTEMA: 'Sistema a medida',
  AUTOMATIZACION: 'Automatización',
}

interface ProjectCardProps {
  project: Project
}

export default function ProjectCard({ project }: ProjectCardProps) {
  const colorCredenciales = acento('#00E5FF', useTheme().palette.mode)

  return (
    <Card
      sx={{
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        p: { xs: 2, md: 3 },
        backgroundColor: 'background.default',
        transition: 'transform 0.3s ease, border-color 0.3s ease',
        '&:hover': { transform: 'translateY(-6px)', borderColor: 'rgba(41,121,255,0.4)' },
      }}
    >
      {project.imageUrl && (
        <MarcoNavegador
          src={project.imageUrl}
          alt={`Captura de ${project.title}`}
          sizes="(max-width: 900px) 100vw, 560px"
        />
      )}
      <Typography
        variant="overline"
        sx={{ mt: 2.5, color: 'primary.main', fontWeight: 700, letterSpacing: 1.5, lineHeight: 1.6 }}
      >
        {CATEGORIAS[project.category]}
      </Typography>
      <Typography variant="h6" component="h3" sx={{ fontWeight: 700, mb: 1, lineHeight: 1.3 }}>
        {project.title}
      </Typography>
      <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7 }}>
        {project.description}
      </Typography>
      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
        {project.techStack.slice(0, 4).map((tech) => (
          <Chip key={tech} label={tech} size="small" variant="outlined" sx={{ fontSize: '0.7rem', color: 'text.secondary' }} />
        ))}
      </Box>
      {project.testUser && project.testPassword && (
        <Typography variant="caption" color="text.secondary" sx={{ mb: 2, overflowWrap: 'anywhere' }}>
          Acceso de prueba{project.testRole ? ` (${project.testRole})` : ''}:{' '}
          <Box component="code" sx={{ color: colorCredenciales }}>{project.testUser}</Box>
          {' · '}
          <Box component="code" sx={{ color: colorCredenciales }}>{project.testPassword}</Box>
        </Typography>
      )}
      <Box sx={{ display: 'flex', gap: 1, mt: 'auto' }}>
        {project.projectUrl && (
          <Button
            size="small"
            variant="outlined"
            startIcon={<OpenInNewIcon />}
            href={project.projectUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Ver en vivo ${project.title}`}
          >
            Ver en vivo
          </Button>
        )}
        {project.githubUrl && (
          <Button
            size="small"
            startIcon={<GitHubIcon />}
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            sx={{ color: 'text.secondary' }}
          >
            GitHub
          </Button>
        )}
      </Box>
    </Card>
  )
}

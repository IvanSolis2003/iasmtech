'use client'

import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import { acento, degradadoTexto } from '@/lib/acentos'
import { enlaceWhatsApp } from '@/lib/whatsapp'

interface CtaSectionProps {
  mensaje?: string
}

export default function CtaSection({ mensaje }: CtaSectionProps) {
  const modo = useTheme().palette.mode
  const colorWhatsApp = acento('#25D366', modo)
  return (
    <Box
      component="section"
      sx={{
        py: { xs: 10, md: 14 },
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'background.paper',
      }}
    >
      {/* Onda SVG decorativa superior */}
      <Box
        component="svg"
        viewBox="0 0 1440 120"
        preserveAspectRatio="none"
        sx={{
          position: 'absolute',
          top: 0,
          left: 0,
          width: '100%',
          height: { xs: 50, md: 90 },
          display: 'block',
        }}
      >
        <path
          d="M0,64 C240,120 480,0 720,32 C960,64 1200,120 1440,48 L1440,0 L0,0 Z"
          fill="rgba(41,121,255,0.08)"
        />
        <path
          d="M0,32 C240,96 480,16 720,48 C960,80 1200,16 1440,64"
          fill="none"
          stroke="rgba(0,229,255,0.35)"
          strokeWidth="2"
        />
      </Box>

      <AnimatedBackground orbs={[
        { top: '-30%', left: '10%', size: 600, color: 'rgba(41,121,255,0.18)', duration: 10 },
        { bottom: '-30%', right: '10%', size: 500, color: 'rgba(0,229,255,0.12)', duration: 12, delay: 3 },
        { top: '30%', left: '50%', size: 300, color: 'rgba(121,41,255,0.1)', duration: 8, delay: 1 },
      ]} gridOpacity={0.05} />

      <Container maxWidth="md" sx={{ position: 'relative', zIndex: 1, textAlign: 'center' }}>
        <Typography
          variant="overline"
          sx={{ color: 'primary.main', fontWeight: 700, letterSpacing: 3 }}
        >
          ¿Listo para comenzar?
        </Typography>

        <Typography
          variant="h2"
          sx={{
            mt: 1,
            mb: 2,
            fontSize: { xs: '2rem', md: '2.8rem' },
            background: degradadoTexto(modo),
            backgroundClip: 'text',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
          }}
        >
          Tienes una idea. Yo la convierto en realidad.
        </Typography>

        <Typography
          variant="body1"
          color="text.secondary"
          sx={{ mb: 5, maxWidth: 480, mx: 'auto', lineHeight: 1.8 }}
        >
          La primera conversación es sin costo y sin compromiso.
          Desde Talca para todo Chile — cuéntame tu proyecto.
        </Typography>

        <Box sx={{ display: 'flex', gap: 2, justifyContent: 'center', flexWrap: 'wrap' }}>
          <Button
            variant="contained"
            size="large"
            href="/#contacto"
            endIcon={<ArrowForwardIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              '&:hover': {
                opacity: 0.9,
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Cuéntame tu proyecto
          </Button>
          <Button
            variant="outlined"
            size="large"
            href={enlaceWhatsApp(mensaje)}
            target="_blank"
            rel="noopener noreferrer"
            startIcon={<WhatsAppIcon />}
            sx={{
              px: 4,
              py: 1.5,
              fontSize: '1rem',
              borderColor: 'rgba(37, 211, 102, 0.5)',
              color: colorWhatsApp,
              '&:hover': {
                borderColor: colorWhatsApp,
                backgroundColor: 'rgba(37, 211, 102, 0.08)',
                transform: 'translateY(-2px)',
              },
              transition: 'all 0.2s ease',
            }}
          >
            Escribir por WhatsApp
          </Button>
        </Box>
      </Container>
    </Box>
  )
}

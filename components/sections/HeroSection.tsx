'use client'

import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Button from '@mui/material/Button'
import Grid from '@mui/material/Grid'
import Chip from '@mui/material/Chip'
import FiberManualRecordIcon from '@mui/icons-material/FiberManualRecord'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import WhatsAppIcon from '@mui/icons-material/WhatsApp'
import MarcoNavegador from '@/components/ui/MarcoNavegador'
import { acento } from '@/lib/acentos'
import { enlaceWhatsApp } from '@/lib/whatsapp'

export default function HeroSection() {
  const modo = useTheme().palette.mode
  const isDark = modo === 'dark'
  return (
    <Box
      component="section"
      id="inicio"
      sx={{
        minHeight: { xs: 'auto', md: 'calc(100vh - 72px)' },
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'background.default',
      }}
    >
      {/* Aurora superior — banda de color que pulsa */}
      <Box sx={{
        position: 'absolute',
        top: '-30%',
        left: '-20%',
        right: '-20%',
        height: '70%',
        background: 'radial-gradient(ellipse 80% 60% at 50% 0%, rgba(41,121,255,0.22) 0%, rgba(0,229,255,0.06) 40%, transparent 70%)',
        animation: 'auroraPulse 8s ease-in-out infinite',
        '@keyframes auroraPulse': {
          '0%, 100%': { opacity: 0.7, transform: 'scaleX(1)' },
          '50%': { opacity: 1, transform: 'scaleX(1.08)' },
        },
        pointerEvents: 'none',
      }} />

      {/* Orbe azul superior izquierdo */}
      <Box sx={{
        position: 'absolute',
        top: '-10%',
        left: '-15%',
        width: { xs: 450, md: 750 },
        height: { xs: 450, md: 750 },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(41,121,255,0.28) 0%, transparent 65%)',
        animation: 'floatA 9s ease-in-out infinite',
        '@keyframes floatA': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(50px, 30px) scale(1.06)' },
          '66%': { transform: 'translate(20px, 60px) scale(0.97)' },
        },
        pointerEvents: 'none',
      }} />

      {/* Orbe cyan inferior derecho */}
      <Box sx={{
        position: 'absolute',
        bottom: '-25%',
        right: '-15%',
        width: { xs: 380, md: 650 },
        height: { xs: 380, md: 650 },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,229,255,0.18) 0%, transparent 65%)',
        animation: 'floatB 11s ease-in-out infinite',
        '@keyframes floatB': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '33%': { transform: 'translate(-40px, -50px) scale(1.1)' },
          '66%': { transform: 'translate(-70px, -20px) scale(0.95)' },
        },
        pointerEvents: 'none',
      }} />

      {/* Orbe magenta centro izquierdo */}
      <Box sx={{
        position: 'absolute',
        top: '55%',
        left: '5%',
        width: { xs: 200, md: 350 },
        height: { xs: 200, md: 350 },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(121,41,255,0.15) 0%, transparent 70%)',
        animation: 'floatC 14s ease-in-out infinite',
        '@keyframes floatC': {
          '0%, 100%': { transform: 'translate(0, 0)' },
          '50%': { transform: 'translate(30px, -40px) scale(1.1)' },
        },
        pointerEvents: 'none',
      }} />

      {/* Orbe pequeño cyan centro derecho */}
      <Box sx={{
        position: 'absolute',
        top: '30%',
        right: '10%',
        width: { xs: 150, md: 280 },
        height: { xs: 150, md: 280 },
        borderRadius: '50%',
        background: 'radial-gradient(circle, rgba(0,229,255,0.12) 0%, transparent 70%)',
        animation: 'floatD 7s ease-in-out infinite',
        '@keyframes floatD': {
          '0%, 100%': { transform: 'translate(0, 0) scale(1)' },
          '50%': { transform: 'translate(-20px, 30px) scale(1.15)' },
        },
        pointerEvents: 'none',
      }} />

      {/* Grid de fondo con movimiento lento */}
      <Box sx={{
        position: 'absolute',
        inset: '-60px',
        backgroundImage: `
          linear-gradient(rgba(41, 121, 255, 0.06) 1px, transparent 1px),
          linear-gradient(90deg, rgba(41, 121, 255, 0.06) 1px, transparent 1px)
        `,
        backgroundSize: '60px 60px',
        animation: 'gridMove 20s linear infinite',
        '@keyframes gridMove': {
          '0%': { transform: 'translate(0, 0)' },
          '100%': { transform: 'translate(60px, 60px)' },
        },
        maskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)',
        WebkitMaskImage: 'radial-gradient(ellipse 85% 85% at 50% 50%, black 30%, transparent 100%)',
        pointerEvents: 'none',
      }} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1, py: { xs: 5, md: 8 } }}>
        <Grid container spacing={{ xs: 5, md: 6 }} alignItems="center">
          <Grid size={{ xs: 12, md: 6 }}>
            <Chip
              icon={<FiberManualRecordIcon sx={{ fontSize: '10px !important', color: '#4caf50 !important' }} />}
              label="Disponible para proyectos"
              variant="outlined"
              sx={{
                mb: 3,
                borderColor: 'rgba(76, 175, 80, 0.5)',
                color: acento('#4caf50', modo),
                backgroundColor: 'rgba(76, 175, 80, 0.08)',
                fontWeight: 600,
                px: 1,
              }}
            />
            <Typography
              variant="h1"
              sx={{ mb: 2.5, fontSize: { xs: '2.4rem', sm: '3rem', lg: '3.6rem' }, lineHeight: 1.1, textWrap: 'balance', color: 'text.primary' }}
            >
              Páginas web y sistemas que{' '}
              <Box
                component="span"
                sx={{
                  background: isDark
                    ? 'linear-gradient(90deg, #2979FF 0%, #00E5FF 100%)'
                    : 'linear-gradient(90deg, #1557CC 0%, #00687A 100%)',
                  backgroundClip: 'text',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}
              >
                le ahorran trabajo
              </Box>{' '}
              a tu pyme
            </Typography>
            <Typography
              variant="h5"
              component="p"
              sx={{ mb: 4, fontWeight: 400, fontSize: { xs: '1.05rem', md: '1.2rem' }, lineHeight: 1.6, color: 'text.secondary', maxWidth: 520 }}
            >
              Sitios, tiendas online, sistemas a medida y automatización. Hablas directo con quien lo desarrolla, desde
              Talca para todo Chile.
            </Typography>
            <Box sx={{ display: 'flex', gap: 2, flexWrap: 'wrap', mb: 2.5 }}>
              <Button
                variant="contained"
                size="large"
                href={enlaceWhatsApp()}
                target="_blank"
                rel="noopener noreferrer"
                startIcon={<WhatsAppIcon />}
                sx={{ px: 3.5, py: 1.6, fontSize: '1rem', fontWeight: 700 }}
              >
                Consultar por WhatsApp
              </Button>
              <Button
                variant="outlined"
                size="large"
                href="#proyectos"
                endIcon={<ArrowForwardIcon />}
                sx={{ px: 3.5, py: 1.6, fontSize: '1rem', color: 'text.primary', borderColor: 'rgba(41,121,255,0.6)' }}
              >
                Ver proyectos
              </Button>
            </Box>
            <Typography variant="body2" color="text.secondary">
              Primera conversación sin costo · Respuesta en menos de 24 horas
            </Typography>
          </Grid>

          <Grid size={{ xs: 12, md: 6 }}>
            <Box sx={{ position: 'relative', pt: { xs: 0, sm: '12%' }, pb: { xs: 0, sm: '20%' } }}>
              <Box sx={{ display: { xs: 'none', sm: 'block' }, position: 'absolute', top: 0, right: 0, width: '62%' }}>
                <MarcoNavegador src="/assets/vidrieria.png" alt="Sitio con cotizador para una vidriería" sizes="360px" priority />
              </Box>
              <Box sx={{ position: 'relative', width: { xs: '100%', sm: '80%' } }}>
                <MarcoNavegador
                  src="/assets/iasocial.webp"
                  alt="IAsocial, plataforma de contenido para redes sociales"
                  sizes="(max-width: 600px) 100vw, 460px"
                  priority
                />
              </Box>
              <Box sx={{ display: { xs: 'none', sm: 'block' }, position: 'absolute', bottom: 0, right: 0, width: '56%' }}>
                <MarcoNavegador src="/assets/proyecto-sistema.png" alt="Panel de gestión de activos y préstamos" sizes="320px" priority />
              </Box>
            </Box>
          </Grid>
        </Grid>
      </Container>
    </Box>
  )
}

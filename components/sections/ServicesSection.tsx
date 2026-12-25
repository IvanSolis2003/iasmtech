'use client'

import { useTheme } from '@mui/material/styles'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import Card from '@mui/material/Card'
import Button from '@mui/material/Button'
import AnimatedBackground from '@/components/ui/AnimatedBackground'
import LanguageIcon from '@mui/icons-material/Language'
import StorefrontIcon from '@mui/icons-material/Storefront'
import PhoneAndroidIcon from '@mui/icons-material/PhoneAndroid'
import SettingsIcon from '@mui/icons-material/Settings'
import SmartToyIcon from '@mui/icons-material/SmartToy'
import BuildIcon from '@mui/icons-material/Build'
import ArrowForwardIcon from '@mui/icons-material/ArrowForward'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'
import { acento } from '@/lib/acentos'

const services = [
  {
    icon: <LanguageIcon sx={{ fontSize: 28 }} />,
    title: 'Presencia Online Profesional',
    benefit: 'Que tus clientes te encuentren en Google y confíen en tu negocio desde el primer clic.',
    color: '#2979FF',
  },
  {
    icon: <StorefrontIcon sx={{ fontSize: 28 }} />,
    title: 'Vende las 24 horas del día',
    benefit: 'Tu tienda online trabajando mientras duermes: pagos, stock y pedidos en piloto automático.',
    color: '#00E5FF',
  },
  {
    icon: <PhoneAndroidIcon sx={{ fontSize: 28 }} />,
    title: 'Tu negocio en el celular',
    benefit: 'Una app con tu nombre que tus clientes descargan, usan y recuerdan todos los días.',
    color: '#2979FF',
  },
  {
    icon: <SettingsIcon sx={{ fontSize: 28 }} />,
    title: 'Controla tu negocio en un solo lugar',
    benefit: 'Olvídate de las planillas Excel. Un sistema hecho exactamente para como trabajas tú.',
    color: '#00E5FF',
  },
  {
    icon: <SmartToyIcon sx={{ fontSize: 28 }} />,
    title: 'Ahorra tiempo con automatización',
    benefit: 'Tareas repetitivas que hace una máquina: cotizaciones, avisos por WhatsApp, reportes automáticos.',
    color: '#2979FF',
  },
  {
    icon: <BuildIcon sx={{ fontSize: 28 }} />,
    title: 'Tranquilidad post-lanzamiento',
    benefit: 'Que tu sitio o sistema nunca se caiga. Actualizaciones, respaldos y soporte cuando los necesitas.',
    color: '#00E5FF',
  },
]

const incluye = [
  'Hecho a medida, sin plantillas genéricas',
  'Monitoreo y respaldos automáticos',
  'Soporte directo por WhatsApp',
]

export default function ServicesSection() {
  const modo = useTheme().palette.mode
  return (
    <Box
      component="section"
      id="servicios"
      sx={{
        py: { xs: 8, md: 12 },
        backgroundColor: 'background.paper',
        position: 'relative',
        overflow: 'hidden',
      }}
    >
      <AnimatedBackground orbs={[
        { top: '-20%', left: '-10%', size: 500, color: 'rgba(41,121,255,0.15)', duration: 10 },
        { bottom: '-20%', right: '-10%', size: 450, color: 'rgba(0,229,255,0.08)', duration: 13, delay: 3 },
        { top: '40%', right: '20%', size: 280, color: 'rgba(0,229,255,0.08)', duration: 8, delay: 1 },
      ]} gridOpacity={0.04} />

      <Container maxWidth="lg" sx={{ position: 'relative', zIndex: 1 }}>
        <Box sx={{ textAlign: 'center', mb: { xs: 5, md: 8 } }}>
          <Typography
            variant="overline"
            sx={{
              color: 'primary.main',
              fontWeight: 700,
              letterSpacing: 4,
              fontSize: '0.75rem',
            }}
          >
            Servicios
          </Typography>
          <Typography variant="h2" sx={{ mt: 1, mb: 2, fontWeight: 800 }}>
            ¿Qué puedo hacer por tu negocio?
          </Typography>
          <Typography variant="body1" color="text.secondary" sx={{ maxWidth: 500, mx: 'auto', fontSize: '1.05rem' }}>
            Sin tecnicismos. Resultados concretos para que tu negocio crezca, estés donde estés en Chile.
          </Typography>
        </Box>

        <Grid container spacing={{ xs: 2, md: 3 }}>
          {services.map((servicio) => {
            const color = acento(servicio.color, modo)
            return (
              <Grid key={servicio.title} size={{ xs: 12, sm: 6, md: 4 }}>
                <Card
                  sx={{
                    height: '100%',
                    display: 'flex',
                    flexDirection: 'column',
                    p: { xs: 2.5, md: 3.5 },
                    backgroundColor: 'background.default',
                    transition: 'transform 0.3s ease, border-color 0.3s ease',
                    '&:hover': { transform: 'translateY(-6px)', borderColor: color },
                  }}
                >
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 1.5 }}>
                    <Box
                      sx={{
                        display: 'flex',
                        flexShrink: 0,
                        p: 1.25,
                        borderRadius: '14px',
                        color,
                        backgroundColor: `${color}15`,
                        border: `1px solid ${color}30`,
                      }}
                    >
                      {servicio.icon}
                    </Box>
                    <Typography variant="h6" component="h3" sx={{ fontWeight: 700, lineHeight: 1.3 }}>
                      {servicio.title}
                    </Typography>
                  </Box>
                  <Typography variant="body2" color="text.secondary" sx={{ mb: 2, lineHeight: 1.7, flexGrow: 1 }}>
                    {servicio.benefit}
                  </Typography>
                  <Button
                    href="#contacto"
                    size="small"
                    endIcon={<ArrowForwardIcon />}
                    aria-label={`Cotizar: ${servicio.title}`}
                    sx={{ alignSelf: 'flex-start', ml: -0.75, color }}
                  >
                    Cotizar
                  </Button>
                </Card>
              </Grid>
            )
          })}
        </Grid>

        <Box
          component="ul"
          sx={{
            listStyle: 'none',
            display: 'flex',
            flexDirection: { xs: 'column', md: 'row' },
            justifyContent: 'center',
            gap: { xs: 1.5, md: 5 },
            mt: { xs: 4, md: 6 },
          }}
        >
          {incluye.map((texto) => (
            <Box component="li" key={texto} sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
              <CheckCircleIcon sx={{ fontSize: 20, color: 'primary.main' }} />
              <Typography variant="body2" color="text.secondary">
                {texto}
              </Typography>
            </Box>
          ))}
        </Box>
      </Container>
    </Box>
  )
}

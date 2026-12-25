import type { Metadata } from 'next'
import Box from '@mui/material/Box'
import Container from '@mui/material/Container'
import Typography from '@mui/material/Typography'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import MarkdownContent from '@/components/ui/MarkdownContent'

export const metadata: Metadata = {
  title: 'Política de privacidad',
  description: 'Qué datos recoge iasmtech.com, para qué se usan, con quién se comparten y cómo pedir que se corrijan o eliminen.',
}

const contenido = `## Quién es responsable

El responsable de tus datos es Iván Solís Manqueo, desde Talca, Chile. Para cualquier consulta sobre privacidad, escribe a **contacto@iasmtech.com**.

## Qué datos recojo

**Cuando me escribes por el formulario:** tu nombre, correo, teléfono (si lo indicas), el tipo de servicio y tu mensaje. También tu dirección IP, solo para limitar los envíos.

**Cuando me escribes por WhatsApp o correo:** tu número o dirección y lo que me cuentes. WhatsApp aplica además su propia política.

**Cuando navegas por el sitio:** páginas visitadas, sitio desde el que llegaste, país, tipo de dispositivo, navegador, sistema operativo, clics, desplazamiento y velocidad de carga. Estas estadísticas usan un identificador aleatorio guardado en tu navegador y no incluyen tu nombre, tu correo ni tu dirección IP.

El sitio también recuerda en tu navegador si prefieres el modo claro u oscuro y si cerraste el aviso de WhatsApp.

## Para qué los uso

- Responder tu consulta y preparar una propuesta, si la pides.
- Entender qué páginas funcionan y corregir problemas del sitio.
- Evitar mensajes automáticos o abusivos.

No vendo tus datos ni los uso para enviarte publicidad.

Uso los datos de contacto porque tú me los entregas para que te responda. Las estadísticas se basan en mi interés legítimo en que el sitio funcione bien.

## Con quién se comparten

Solo con los servicios que hacen funcionar el sitio:

- **Vercel:** alojamiento y estadísticas de visitas.
- **Neon:** base de datos donde se guardan los mensajes.
- **Formspree:** aviso por correo de cada mensaje nuevo.

Estos proveedores pueden guardar información fuera de Chile.

## Cuánto tiempo los guardo

Conservo los mensajes mientras sirvan para responderte y dar seguimiento a tu consulta o proyecto. Puedes pedirme que los elimine antes.

La dirección IP del formulario deja de usarse después de una hora y se borra con el siguiente envío o inicio de sesión en el sitio.

## Tus derechos

La Ley 19.628, modificada por la Ley 21.719, te permite pedir acceso a tus datos, corregirlos, eliminarlos, oponerte a su uso, bloquearlos temporalmente o recibir una copia para llevarlos a otro servicio. Escribe a **contacto@iasmtech.com** e indica qué necesitas; puedo pedirte que confirmes tu identidad.

Si no quedas conforme con la respuesta, puedes reclamar ante la Agencia de Protección de Datos Personales.

## Cambios

Si esta política cambia, publicaré aquí la nueva versión con su fecha.`

export default function PrivacidadPage() {
  return (
    <>
      <Navbar />
      <Box component="main" sx={{ backgroundColor: 'background.default', pt: { xs: 4, md: 8 }, pb: { xs: 8, md: 12 } }}>
        <Container maxWidth="md">
          <Typography variant="h2" component="h1" sx={{ mb: 1, fontSize: { xs: '2rem', md: '2.5rem' } }}>
            Política de privacidad
          </Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>
            Actualizada el 25 de diciembre de 2026
          </Typography>
          <MarkdownContent content={contenido} />
        </Container>
      </Box>
      <Footer />
    </>
  )
}

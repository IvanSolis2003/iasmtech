import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'
import CheckCircleIcon from '@mui/icons-material/CheckCircle'

interface ListaMarcadaProps {
  titulo: string
  items: string[]
}

export default function ListaMarcada({ titulo, items }: ListaMarcadaProps) {
  return (
    <Box
      sx={{
        height: '100%',
        p: { xs: 3, md: 4 },
        borderRadius: '24px',
        backgroundColor: 'background.paper',
        border: '1px solid rgba(41, 121, 255, 0.15)',
      }}
    >
      <Typography variant="h2" sx={{ fontSize: { xs: '1.4rem', md: '1.6rem' }, mb: 3 }}>
        {titulo}
      </Typography>
      <Box component="ul" sx={{ listStyle: 'none', display: 'grid', gap: 2 }}>
        {items.map((item) => (
          <Box component="li" key={item} sx={{ display: 'flex', gap: 1.5 }}>
            <CheckCircleIcon sx={{ fontSize: 22, color: 'primary.main', flexShrink: 0, mt: 0.25 }} />
            <Typography variant="body1" color="text.secondary">
              {item}
            </Typography>
          </Box>
        ))}
      </Box>
    </Box>
  )
}

import Image from 'next/image'
import Box from '@mui/material/Box'

interface MarcoNavegadorProps {
  src: string
  alt: string
  sizes: string
  priority?: boolean
}

export default function MarcoNavegador({ src, alt, sizes, priority = false }: MarcoNavegadorProps) {
  return (
    <Box
      sx={{
        borderRadius: '14px',
        overflow: 'hidden',
        border: '1px solid rgba(41,121,255,0.25)',
        backgroundColor: 'background.paper',
        boxShadow: '0 24px 60px rgba(0,0,0,0.35)',
      }}
    >
      <Box sx={{ display: 'flex', gap: 0.75, px: 1.5, py: 1 }} aria-hidden>
        {[0, 1, 2].map((punto) => (
          <Box key={punto} sx={{ width: 8, height: 8, borderRadius: '50%', backgroundColor: 'rgba(41,121,255,0.35)' }} />
        ))}
      </Box>
      <Box sx={{ position: 'relative', aspectRatio: '16 / 9.5' }}>
        <Image src={src} alt={alt} fill priority={priority} sizes={sizes} style={{ objectFit: 'cover', objectPosition: 'left top' }} />
      </Box>
    </Box>
  )
}

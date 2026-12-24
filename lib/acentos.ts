import { type PaletteMode } from '@mui/material/styles'

const ACENTOS_CLAROS: Record<string, string> = {
  '#2979FF': '#1557CC',
  '#00E5FF': '#00687A',
  '#69F0AE': '#0B6B3C',
  '#FFD740': '#7A5200',
  '#FF6E40': '#B23A12',
  '#EA80FC': '#8E24AA',
  '#4caf50': '#1B6E2E',
  '#25D366': '#0B6B3C',
}

export function acento(color: string, modo: PaletteMode): string {
  return modo === 'light' ? ACENTOS_CLAROS[color] ?? color : color
}

export function degradadoTexto(modo: PaletteMode): string {
  return modo === 'light'
    ? 'linear-gradient(135deg, #0A0A0F 0%, #1557CC 100%)'
    : 'linear-gradient(135deg, #F0F0F0 0%, #75A7FF 100%)'
}

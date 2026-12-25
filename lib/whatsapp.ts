const NUMERO = '56953074204'
const MENSAJE = 'Hola Iván, me gustaría consultarte por un proyecto.'

export function enlaceWhatsApp(mensaje: string = MENSAJE): string {
  return `https://wa.me/${NUMERO}?text=${encodeURIComponent(mensaje)}`
}

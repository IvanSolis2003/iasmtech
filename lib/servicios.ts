import { type Category } from '@/types'

export type SlugServicio =
  | 'paginas-web'
  | 'tiendas-online'
  | 'apps-moviles'
  | 'sistemas-a-medida'
  | 'automatizacion'
  | 'soporte'

export interface Servicio {
  slug: SlugServicio
  nombre: string
  titulo: string
  beneficio: string
  color: string
  encabezado: string
  descripcion: string
  situaciones: string[]
  incluye: string[]
  categoria?: Category
  mensaje: string
}

export const servicios: Servicio[] = [
  {
    slug: 'paginas-web',
    nombre: 'Páginas web',
    titulo: 'Presencia Online Profesional',
    beneficio: 'Que tus clientes te encuentren en Google y confíen en tu negocio desde el primer clic.',
    color: '#2979FF',
    encabezado: 'Una página web que explica lo que haces y facilita que te escriban',
    descripcion:
      'Páginas web a medida para pymes y emprendedores de Talca y todo Chile, rápidas en el celular y con contacto directo por WhatsApp.',
    situaciones: [
      'Te buscan en Google y no apareces, o solo encuentran tus redes.',
      'Respondes una y otra vez las mismas preguntas por WhatsApp.',
      'Tienes una página antigua que se ve mal en el celular.',
    ],
    incluye: [
      'Diseño propio, pensado primero para el celular',
      'Estructura y textos preparados para Google',
      'Formulario de contacto y botón de WhatsApp',
      'Panel para cambiar textos y fotos, si lo necesitas',
      'Publicación con tu dominio y conexión segura',
    ],
    categoria: 'WEB',
    mensaje: 'Hola Iván, me gustaría consultarte por una página web.',
  },
  {
    slug: 'tiendas-online',
    nombre: 'Tiendas online',
    titulo: 'Vende las 24 horas del día',
    beneficio: 'Tu tienda online trabajando mientras duermes: pagos, stock y pedidos en piloto automático.',
    color: '#00E5FF',
    encabezado: 'Una tienda online que recibe pedidos aunque tu local esté cerrado',
    descripcion:
      'Tiendas online a medida para pymes chilenas, con catálogo, pedidos y un panel para administrar productos y stock sin depender de nadie.',
    situaciones: [
      'Vendes por redes o WhatsApp y se te pierden pedidos.',
      'No sabes con certeza cuánto stock te queda.',
      'Quieres que vean tu catálogo sin tener que preguntarte.',
    ],
    incluye: [
      'Catálogo con categorías, fotos y buscador',
      'Carrito de compras o pedido por WhatsApp, según cómo vendas',
      'Conexión con medios de pago, si quieres cobrar en línea',
      'Panel para administrar productos, stock y pedidos',
      'Avisos por correo con cada pedido',
    ],
    categoria: 'ECOMMERCE',
    mensaje: 'Hola Iván, me gustaría consultarte por una tienda online.',
  },
  {
    slug: 'apps-moviles',
    nombre: 'Apps móviles',
    titulo: 'Tu negocio en el celular',
    beneficio: 'Una app con tu nombre que tus clientes descargan, usan y recuerdan todos los días.',
    color: '#2979FF',
    encabezado: 'Una app para que tu equipo o tus clientes trabajen desde el celular',
    descripcion:
      'Apps móviles para pymes y emprendedores en Chile: instalables en el celular, con cuentas de usuario, recordatorios y panel de administración.',
    situaciones: [
      'Tu equipo trabaja en terreno y anota todo en papel.',
      'Tus clientes necesitan consultar o reservar desde el celular.',
      'Tienes una idea de app y no sabes por dónde partir.',
    ],
    incluye: [
      'App instalable desde el navegador o para Android, según el caso',
      'Cuentas de usuario con distintos permisos',
      'Avisos y recordatorios',
      'Uso con señal débil o sin conexión, cuando el proyecto lo requiere',
      'Panel web para administrar la información',
    ],
    categoria: 'APP_MOVIL',
    mensaje: 'Hola Iván, me gustaría consultarte por una app.',
  },
  {
    slug: 'sistemas-a-medida',
    nombre: 'Sistemas a medida',
    titulo: 'Controla tu negocio en un solo lugar',
    beneficio: 'Olvídate de las planillas Excel. Un sistema hecho exactamente para como trabajas tú.',
    color: '#00E5FF',
    encabezado: 'Un sistema hecho para la forma en que trabaja tu negocio',
    descripcion:
      'Sistemas a medida para pymes: inventario, préstamos, reservas y reportes en un solo lugar, sin planillas sueltas ni datos repetidos.',
    situaciones: [
      'Llevas el negocio en varias planillas que nadie más entiende.',
      'Pierdes tiempo buscando quién tiene qué o en qué estado va cada cosa.',
      'Los programas que probaste no calzan con tu forma de trabajar.',
    ],
    incluye: [
      'Levantamiento de cómo trabajas hoy, antes de programar',
      'Usuarios con distintos roles y permisos',
      'Registro, búsqueda e historial de cada movimiento',
      'Reportes para tomar decisiones',
      'Capacitación para que tu equipo lo use desde el primer día',
    ],
    categoria: 'SISTEMA',
    mensaje: 'Hola Iván, me gustaría consultarte por un sistema a medida.',
  },
  {
    slug: 'automatizacion',
    nombre: 'Automatización',
    titulo: 'Ahorra tiempo con automatización',
    beneficio: 'Tareas repetitivas que hace una máquina: cotizaciones, avisos por WhatsApp, reportes automáticos.',
    color: '#2979FF',
    encabezado: 'Deja de repetir a mano las tareas de todos los días',
    descripcion:
      'Automatización de procesos con n8n e inteligencia artificial para pymes en Chile: avisos, reportes y tareas repetitivas que se hacen solas.',
    situaciones: [
      'Copias los mismos datos de un lugar a otro.',
      'Se te olvida avisar, confirmar o hacer seguimiento.',
      'Armas el mismo reporte todas las semanas.',
    ],
    incluye: [
      'Revisión de tus tareas para elegir cuál conviene automatizar primero',
      'Flujos con n8n conectados a las herramientas que ya usas',
      'Avisos por correo o mensajería',
      'Inteligencia artificial solo donde aporta, con revisión tuya',
      'Alertas cuando un flujo falla',
    ],
    categoria: 'AUTOMATIZACION',
    mensaje: 'Hola Iván, me gustaría consultarte por una automatización.',
  },
  {
    slug: 'soporte',
    nombre: 'Soporte y mantención',
    titulo: 'Tranquilidad post-lanzamiento',
    beneficio: 'Actualizaciones, respaldos y ayuda directa cuando algo falla o necesitas un cambio.',
    color: '#00E5FF',
    encabezado: 'Alguien a quien escribirle cuando tu sitio o sistema lo necesita',
    descripcion:
      'Soporte y mantención de sitios web y sistemas para pymes: actualizaciones, respaldos, correcciones y mejoras, con trato directo.',
    situaciones: [
      'Quien hizo tu página ya no responde.',
      'Tu sitio está lento, falla o muestra errores.',
      'Necesitas cambios y no sabes a quién pedírselos.',
    ],
    incluye: [
      'Revisión inicial del estado del sitio, aunque lo haya hecho otra persona',
      'Actualizaciones de seguridad',
      'Respaldos automáticos',
      'Corrección de errores y cambios puntuales',
      'Contacto directo conmigo por WhatsApp',
    ],
    mensaje: 'Hola Iván, me gustaría consultarte por soporte para mi sitio o sistema.',
  },
]

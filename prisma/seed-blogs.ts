import 'dotenv/config'
import { PrismaClient } from '@prisma/client'
import { PrismaPg } from '@prisma/adapter-pg'

const adapter = new PrismaPg({ connectionString: process.env.DATABASE_URL! })
const prisma = new PrismaClient({ adapter })

const posts = [
  {
    slug: 'cuanto-cuesta-sitio-web-chile',
    title: '¿Cuánto cuesta un sitio web en Chile? De qué depende',
    excerpt: 'No hay un valor único: depende de lo que necesitas resolver. Estos son los factores que más pesan y lo que conviene tener claro antes de pedir una propuesta.',
    imageUrl: '/assets/blog-costo-sitio-web.jpg',
    published: true,
    publishedAt: new Date('2026-03-01'),
    content: `## ¿Por qué no hay un valor único?

Es una de las preguntas más comunes entre emprendedores y dueños de negocio: *"¿Cuánto cuesta hacer un sitio web?"*. La respuesta honesta es que depende de lo que necesitas resolver. Dos páginas que se ven parecidas pueden requerir trabajos muy distintos por dentro.

En vez de una cifra que no calzaría con tu caso, aquí tienes los factores que más pesan y lo que conviene tener claro antes de pedir una propuesta.

---

## Primero, qué tipo de proyecto necesitas

### 1. Página de una sola sección o de conversión
Presenta un servicio o producto y lleva a una acción clara, como escribir por WhatsApp.
- **Ideal para:** profesionales independientes, talleres, servicios locales y campañas.

### 2. Sitio de empresa
Tiene varias páginas: inicio, servicios, nosotros, proyectos, blog y contacto.
- **Ideal para:** negocios que ya tienen una oferta definida y quieren mostrarla con orden.

### 3. Tienda online
Suma catálogo, pedidos, stock y, si quieres, pagos en línea.
- **Ideal para:** marcas, tiendas y productores que venden de forma constante.

### 4. Sistema o aplicación a medida
Se diseña según cómo trabaja tu negocio: inventarios, reservas, portales privados o reportes.
- **Ideal para:** equipos que hoy dependen de planillas sueltas o tareas repetidas a mano.

---

## Los factores que más influyen

1. **Alcance:** cuántas páginas, funciones y tipos de usuario necesita.
2. **Contenido:** si ya tienes textos y buenas fotos, el trabajo es más corto.
3. **Diseño:** adaptar una plantilla no es lo mismo que diseñar algo propio.
4. **Integraciones:** medios de pago, WhatsApp, correo u otros sistemas que ya usas.
5. **Autonomía:** un panel para editar tú mismo requiere más desarrollo, pero después no dependes de nadie.
6. **Mantención:** actualizaciones, respaldos y soporte después de publicar.

---

## Qué tener claro antes de pedir una propuesta

- Qué problema quieres resolver: que te encuentren, vender, ordenar el trabajo.
- Quién va a usar el sitio y desde qué dispositivo.
- Qué es indispensable ahora y qué puede esperar a una segunda etapa.
- Ejemplos de sitios que te gustan y por qué.

## Cómo comparar propuestas

Pide que indiquen qué incluye y qué no, los plazos, quién será dueño del código y del dominio, y qué pasa después de publicar. Revisa también trabajos anteriores que estén en línea.

¿Tienes un proyecto en mente? Escríbeme por WhatsApp o por el formulario de contacto. La primera conversación es sin costo y vemos juntos qué te conviene.`,
  },
  {
    slug: 'automatizacion-ia-para-pymes-chile',
    title: 'Cómo automatizar tu negocio con n8n e Inteligencia Artificial en Chile',
    excerpt: 'Aprende cómo las PYMES y emprendedores en Chile están ahorrando decenas de horas al mes automatizando WhatsApp, cotizaciones, recordatorios y atención al cliente con n8n y Gemini.',
    imageUrl: '/assets/blog-automatizacion-ia.jpg',
    published: true,
    publishedAt: new Date('2026-06-15'),
    content: `## El verdadero poder de la automatización para PYMES

Muchos dueños de negocio en Chile pasan entre 2 y 4 horas al día respondiendo las mismas preguntas en WhatsApp, enviando presupuestos manualmente o confirmando citas una por una.

Hoy en día, herramientas como **n8n** combinadas con modelos de **Inteligencia Artificial (como Gemini API)** permiten conectar todos tus sistemas para que las tareas repetitivas se ejecuten solas en segundo plano.

---

## 3 Casos reales de automatización aplicados a negocios

### 1. Recordatorios y confirmaciones automáticas por WhatsApp
- **El problema:** En salones de belleza, centros médicos o consultorías, entre un 20% y 30% de los clientes olvidan su cita si no se les avisa con anticipación.
- **La solución:** Un flujo automatizado que toma la reserva de la base de datos y envía un mensaje personalizado por WhatsApp 24 horas antes y 2 horas antes de la cita, permitiendo al cliente confirmar o reagendar con un solo clic.

---

### 2. Cotizadores automáticos inteligentes
- **El problema:** Responder cotizaciones personalizadas de clientes puede demorar horas o días, perdiendo el interés del comprador.
- **La solución:** Formularios dinámicos paso a paso que calculan el valor estimado al instante, guardan el lead en tu base de datos, notifican a tu correo y derivan la conversación a WhatsApp con todos los datos precargados.

---

### 3. Asistentes conversacionales con IA adaptados a tu catálogo
- **El problema:** Clientes consultando stock, horarios o recomendaciones fuera del horario comercial.
- **La solución:** Un asistente inteligente entrenado con tu catálogo real que responde dudas frecuentes con lenguaje natural y deriva a un humano solo los casos complejos o listos para pagar.

---

## ¿Por qué elegir n8n sobre otras herramientas?

A diferencia de plataformas como Zapier o Make que cobran tarifas mensuales elevadas por cada tarea ejecutada, **n8n** puede desplegarse en servidores propios (o instancias cloud ligeras) sin límites de ejecuciones, brindando control total sobre la privacidad de los datos de tus clientes.

---

## Conclusión

La automatización no es solo para grandes corporaciones: es la herramienta más efectiva para que una pequeña empresa multiplique su capacidad de atención sin aumentar sus costos fijos.

Si quieres evaluar qué procesos de tu negocio se pueden automatizar, conversemos y diseñemos un flujo a tu medida.`,
  },
  {
    slug: 'pwa-vs-apps-nativas-para-emprendedores',
    title: 'PWA vs App Nativa: La mejor opción para lanzar tu aplicación móvil en 2026',
    excerpt: '¿Vale la pena publicar en Google Play y App Store o te conviene una Progressive Web App (PWA)? Ventajas, costos, rendimiento y el caso real de RutinIA.',
    imageUrl: '/assets/blog-pwa-apps-moviles.jpg',
    published: true,
    publishedAt: new Date('2026-08-20'),
    content: `## El dilema móvil: ¿App de tienda o Progressive Web App?

Cuando un emprendedor o empresa decide lanzar una aplicación móvil, la primera idea suele ser: *"creemos una app para Google Play y App Store"*. 

Sin embargo, publicar y mantener dos aplicaciones nativas independientes duplica buena parte del trabajo, además de lidiar con las revisiones de las tiendas y sus comisiones de hasta el 30%.

Aquí es donde las **Progressive Web Apps (PWA)** se han convertido en la opción más inteligente y rentable en 2026.

---

## ¿Qué es exactamente una PWA?

Una PWA es una aplicación web construida con tecnologías modernas (como **Next.js, TypeScript y React**) que ofrece la experiencia de una app instalada en el celular:

- **Icono en la pantalla de inicio:** El usuario la instala directamente desde su navegador con un toque.
- **Funcionamiento sin conexión:** Guarda datos en caché para operar incluso sin internet o con señal débil.
- **Acceso a hardware del dispositivo:** Cámara, sensores de movimiento, geolocalización y notificaciones push.
- **Actualizaciones instantáneas:** Cada vez que publicas una mejora, todos tus usuarios la reciben al segundo sin tener que descargar una actualización pesada.

---

## Comparativa: PWA vs App Nativa

| Característica | Progressive Web App (PWA) | App Nativa (iOS + Android) |
|---|---|---|
| **Costo de desarrollo** | Menor (1 sola base de código) | Alto (2 plataformas separadas) |
| **Tiempo de lanzamiento** | Días o semanas | Meses (esperando aprobación) |
| **Comisiones de venta** | 0% (pagas tus propias pasarelas) | 15% – 30% a las tiendas |
| **Instalación** | 1 clic desde la web | Búsqueda y descarga pesada en tienda |
| **Mantenimiento** | Unificado e instantáneo | Actualizaciones separadas por tienda |

---

## El caso de éxito: RutinIA

En nuestro proyecto **RutinIA** (app inteligente de entrenamiento físico), implementamos una arquitectura PWA en Next.js 16:

1. **Visión por computadora en cliente:** Detección de postura con MediaPipe Pose directamente en el navegador del celular sin requerir servidores costosos.
2. **Asistente inteligente con Gemini API:** Respuestas y generación de rutinas adaptadas en tiempo real.
3. **Modo offline:** El usuario puede llevar el registro de sus series y pesos en el gimnasio sin depender de la señal móvil.

---

## ¿Cuándo elegir cada una?

- **Elige una PWA** si buscas validar tu idea rápido, ofrecer herramientas internas, sistemas de gestión móvil o plataformas de membresías con costos controlados.
- **Elige una App Nativa** solo si necesitas gráficos 3D pesados de videojuegos o acceso de ultra bajo nivel al kernel del sistema operativo.

¿Tienes una idea de app y no sabes qué camino tomar? Conversemos y definamos la mejor arquitectura para tu presupuesto y modelo de negocio.`,
  },
]

async function main() {
  for (const postData of posts) {
    const post = await prisma.blogPost.upsert({
      where: { slug: postData.slug },
      update: postData,
      create: postData,
    })
    console.log(`✓ Post sincronizado: "${post.title}" [${post.slug}]`)
  }
}

main()
  .catch((e) => {
    console.error(e)
    process.exit(1)
  })
  .finally(() => prisma.$disconnect())


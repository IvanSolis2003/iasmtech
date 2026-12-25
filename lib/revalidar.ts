import { revalidatePath } from 'next/cache'

export function revalidarBlog() {
  revalidatePath('/')
  revalidatePath('/blog')
  revalidatePath('/sitemap.xml')
}

export function revalidarProyectos() {
  revalidatePath('/')
  revalidatePath('/proyectos')
  revalidatePath('/(public)/servicios/[slug]', 'page')
}

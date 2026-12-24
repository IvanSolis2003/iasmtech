interface JsonLdProps {
  datos: Record<string, unknown>
}

export default function JsonLd({ datos }: JsonLdProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(datos).replace(/</g, '\\u003c') }}
    />
  )
}

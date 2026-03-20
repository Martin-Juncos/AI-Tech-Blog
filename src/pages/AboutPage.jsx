import { NewsletterCard } from '../components/blog/NewsletterCard.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'

export function AboutPage() {
  return (
    <section className="section-spacing">
      <div className="container-shell space-y-12">
        <SectionHeader
          eyebrow="About"
          title="Un blog para entender tecnologia con criterio editorial"
          description="AI Tech Blog nace como una base moderna y escalable para publicar analisis, herramientas y tendencias sobre inteligencia artificial y desarrollo."
        />

        <div className="grid gap-6 md:grid-cols-3">
          {[
            {
              title: 'Claridad antes que ruido',
              body: 'El objetivo es explicar bien, no solo publicar rapido. Cada seccion esta pensada para lectura comoda y descubrimiento simple.',
            },
            {
              title: 'Base preparada para crecer',
              body: 'La arquitectura separa datos, rutas, layout y bloques de contenido para facilitar nuevas plantillas y futuras integraciones.',
            },
            {
              title: 'Diseno con identidad tech',
              body: 'El lenguaje visual es oscuro, sobrio y tecnologico, con motion discreto y foco fuerte en jerarquia tipografica.',
            },
          ].map((item) => (
            <article key={item.title} className="surface-muted p-6">
              <h3 className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
                {item.title}
              </h3>
              <p className="mt-4 text-sm leading-7 text-[var(--color-text-secondary)]">{item.body}</p>
            </article>
          ))}
        </div>

        <NewsletterCard />
      </div>
    </section>
  )
}

import { useState } from 'react'
import { Button } from '../components/ui/Button.jsx'
import { Input } from '../components/ui/Input.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { siteConfig } from '../constants/site.js'

export function ContactPage() {
  const [submitted, setSubmitted] = useState(false)

  return (
    <section className="section-spacing">
      <div className="container-shell grid gap-8 xl:grid-cols-[0.75fr_1.25fr]">
        <div className="space-y-5">
          <SectionHeader
            eyebrow="Contacto"
            title="Hablemos de producto, contenido o tecnologia"
            description="Esta primera version es frontend-only. El formulario funciona como demo UX y deja claro que la siguiente iteracion puede conectarse a una capa real."
          />
          <div className="surface-muted p-6">
            <p className="text-sm uppercase tracking-[0.22em] text-cyan-200/70">Email directo</p>
            <a
              href={`mailto:${siteConfig.contactEmail}`}
              className="mt-3 block text-lg font-medium text-white transition-colors hover:text-cyan-100"
            >
              {siteConfig.contactEmail}
            </a>
          </div>
        </div>

        <form
          className="surface-card space-y-5 p-6 md:p-8"
          onSubmit={(event) => {
            event.preventDefault()
            setSubmitted(true)
          }}
        >
          <div className="grid gap-5 md:grid-cols-2">
            <Input placeholder="Nombre" aria-label="Nombre" required />
            <Input placeholder="Email" type="email" aria-label="Email" required />
          </div>
          <Input placeholder="Empresa o proyecto" aria-label="Empresa o proyecto" />
          <textarea
            className="interactive-outline min-h-40 w-full rounded-[22px] border border-white/10 bg-slate-950/40 px-4 py-3 text-white placeholder:text-slate-400 focus:border-cyan-400/40"
            placeholder="Cuentanos que estas construyendo o que tema te interesa."
            aria-label="Mensaje"
            required
          />
          <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
            <p className="text-sm leading-6 text-[var(--color-text-secondary)]">
              {submitted
                ? 'Gracias. Este formulario es demostrativo, pero el flujo UX ya esta listo para conectarse a una integracion real.'
                : 'El envio real aun no esta habilitado. Esta seccion valida la experiencia y deja el punto de extension listo.'}
            </p>
            <Button type="submit">Enviar mensaje</Button>
          </div>
        </form>
      </div>
    </section>
  )
}

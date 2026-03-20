import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { paths } from '../../routes/paths.js'
import { buttonClassNames } from '../ui/buttonStyles.js'

export function NewsletterCard() {
  return (
    <aside className="surface-card overflow-hidden p-6 md:p-8">
      <div className="space-y-4">
        <span className="eyebrow">Mantente cerca</span>
        <h3
          className="text-2xl font-semibold text-white md:text-3xl"
          style={{ fontFamily: 'var(--font-display)' }}
        >
          Una base editorial lista para crecer.
        </h3>
        <p className="max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)] md:text-base">
          Esta primera version no incluye newsletter funcional, pero si una arquitectura lista
          para sumar suscripciones, curacion avanzada y nuevas colecciones sin rehacer la UI.
        </p>
        <Link to={paths.contact} className={buttonClassNames({ size: 'md' })}>
          Contactar al equipo
          <ArrowRight className="size-4" />
        </Link>
      </div>
    </aside>
  )
}

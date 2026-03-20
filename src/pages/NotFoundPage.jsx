import { Link } from 'react-router-dom'
import { paths } from '../routes/paths.js'
import { buttonClassNames } from '../components/ui/buttonStyles.js'

export function NotFoundPage({
  title = 'No encontramos esa pagina.',
  description = 'La ruta o el contenido que buscabas no esta disponible. Puedes volver al inicio o explorar el blog.',
}) {
  return (
    <section className="section-spacing">
      <div className="container-shell">
        <div className="surface-card flex flex-col items-start gap-6 px-6 py-10 md:px-10 md:py-14">
          <span className="eyebrow">404</span>
          <div className="space-y-4">
            <h1
              className="text-4xl font-semibold text-white md:text-5xl"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {title}
            </h1>
            <p className="max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
              {description}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link to={paths.home} className={buttonClassNames()}>
              Volver al inicio
            </Link>
            <Link to={paths.blog} className={buttonClassNames({ variant: 'secondary' })}>
              Explorar articulos
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}

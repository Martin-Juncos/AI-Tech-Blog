import { Link } from 'react-router-dom'
import { primaryNavigation } from '../../constants/navigation.js'
import { siteConfig } from '../../constants/site.js'

export function Footer() {
  return (
    <footer className="border-t border-white/8 bg-slate-950/60">
      <div className="container-shell grid gap-10 py-12 md:grid-cols-[1.2fr_0.8fr_0.8fr]">
        <div className="space-y-4">
          <p
            className="text-2xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {siteConfig.name}
          </p>
          <p className="max-w-xl text-sm leading-7 text-[var(--color-text-secondary)]">
            Un espacio editorial para seguir tecnologia, inteligencia artificial, herramientas
            utiles y decisiones de producto con una mirada clara y aplicada.
          </p>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200/70">
            Navegacion
          </p>
          <div className="flex flex-col gap-3 text-sm text-[var(--color-text-secondary)]">
            {primaryNavigation.map((item) => (
              <Link key={item.href} to={item.href} className="transition-colors hover:text-white">
                {item.label}
              </Link>
            ))}
          </div>
        </div>

        <div className="space-y-4">
          <p className="text-sm font-semibold uppercase tracking-[0.22em] text-cyan-200/70">
            Contacto
          </p>
          <a
            href={`mailto:${siteConfig.contactEmail}`}
            className="block text-sm text-[var(--color-text-secondary)] transition-colors hover:text-white"
          >
            {siteConfig.contactEmail}
          </a>
          <div className="flex flex-wrap gap-3 text-sm text-[var(--color-text-secondary)]">
            {siteConfig.socialLinks.map((item) => (
              <a key={item.label} href={item.href} target="_blank" rel="noreferrer" className="transition-colors hover:text-white">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  )
}

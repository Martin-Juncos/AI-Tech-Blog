import { X } from 'lucide-react'
import { Link } from 'react-router-dom'
import { primaryNavigation } from '../../constants/navigation.js'
import { siteConfig } from '../../constants/site.js'

export function MobileMenu({ isOpen, onClose }) {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/70 backdrop-blur-sm lg:hidden" onClick={onClose}>
      <div
        className="ml-auto flex h-full w-[85vw] max-w-sm flex-col gap-8 border-l border-white/10 bg-[var(--color-app-bg-alt)] p-6"
        onClick={(event) => event.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-cyan-200/80">{siteConfig.shortName}</p>
            <p className="mt-2 max-w-[18ch] text-sm text-[var(--color-text-secondary)]">
              {siteConfig.tagline}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="interactive-outline inline-flex size-10 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white"
            aria-label="Cerrar menu"
          >
            <X className="size-5" />
          </button>
        </div>

        <nav className="flex flex-col gap-3" aria-label="Navegacion mobile">
          {primaryNavigation.map((item) => (
            <Link
              key={item.href}
              to={item.href}
              onClick={onClose}
              className="rounded-2xl border border-white/8 bg-white/4 px-4 py-3 text-base text-white transition-colors hover:border-cyan-400/25 hover:bg-cyan-400/10"
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </div>
  )
}

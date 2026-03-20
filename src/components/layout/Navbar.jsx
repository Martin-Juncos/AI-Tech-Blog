import { Menu, Search } from 'lucide-react'
import { NavLink, Link } from 'react-router-dom'
import { primaryNavigation } from '../../constants/navigation.js'
import { siteConfig } from '../../constants/site.js'
import { paths } from '../../routes/paths.js'
import { cn } from '../../utils/cn.js'

export function Navbar({ onOpenMenu }) {
  return (
    <header className="fixed inset-x-0 top-0 z-30 border-b border-white/8 bg-slate-950/70 backdrop-blur-xl">
      <div className="container-shell flex h-20 items-center justify-between gap-4">
        <Link to={paths.home} className="group flex items-center gap-3">
          <div className="flex size-11 items-center justify-center rounded-2xl border border-cyan-300/22 bg-cyan-400/12 text-cyan-100">
            <span className="text-sm font-semibold tracking-[0.18em]">{siteConfig.shortName}</span>
          </div>
          <div className="hidden md:block">
            <p className="text-sm font-semibold text-white">{siteConfig.name}</p>
            <p className="text-xs text-[var(--color-text-secondary)] transition-colors group-hover:text-cyan-100">
              {siteConfig.tagline}
            </p>
          </div>
        </Link>

        <nav className="hidden items-center gap-2 lg:flex" aria-label="Principal">
          {primaryNavigation.map((item) => (
            <NavLink
              key={item.href}
              to={item.href}
              className={({ isActive }) =>
                cn(
                  'interactive-outline rounded-full px-4 py-2 text-sm transition-colors',
                  isActive
                    ? 'bg-cyan-400/14 text-white'
                    : 'text-[var(--color-text-secondary)] hover:bg-white/5 hover:text-white',
                )
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            to={paths.blog}
            className="interactive-outline hidden h-11 items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 text-sm text-[var(--color-text-secondary)] transition-colors hover:border-cyan-400/20 hover:text-white md:inline-flex"
          >
            <Search className="size-4" />
            Buscar
          </Link>
          <button
            type="button"
            onClick={onOpenMenu}
            className="interactive-outline inline-flex size-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-white lg:hidden"
            aria-label="Abrir menu"
          >
            <Menu className="size-5" />
          </button>
        </div>
      </div>
    </header>
  )
}

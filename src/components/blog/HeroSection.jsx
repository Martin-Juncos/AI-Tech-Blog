import { ArrowRight, TrendingUp } from 'lucide-react'
import { motion as Motion } from 'motion/react'
import { Link } from 'react-router-dom'
import heroGrid from '../../assets/images/hero-grid.svg'
import { getCategoryPath, getPostPath, paths } from '../../routes/paths.js'
import { buttonClassNames } from '../ui/buttonStyles.js'
import { SearchBar } from '../ui/SearchBar.jsx'

export function HeroSection({
  leadPost,
  searchValue,
  onSearchChange,
  onSearchSubmit,
  totalPosts,
  totalCategories,
}) {
  if (!leadPost) {
    return null
  }

  return (
    <section className="section-spacing">
      <div className="container-shell">
        <div className="surface-card relative overflow-hidden px-6 py-8 md:px-10 md:py-12">
          <img
            src={heroGrid}
            alt=""
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-45"
          />
          <div className="relative grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
            <Motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="space-y-8"
            >
              <div className="space-y-4">
                <span className="eyebrow">Editorial AI & Tech</span>
                <h1
                  className="max-w-3xl text-4xl font-semibold tracking-tight text-white md:text-6xl"
                  style={{ fontFamily: 'var(--font-display)' }}
                >
                  Lectura clara para entender tecnologia e inteligencia artificial sin ruido.
                </h1>
                <p className="max-w-2xl text-base leading-8 text-[var(--color-text-secondary)] md:text-lg">
                  Analisis, herramientas, tutoriales y criterio editorial para explorar IA,
                  desarrollo web y tendencias digitales con una mirada practica.
                </p>
              </div>

              <SearchBar
                value={searchValue}
                onChange={onSearchChange}
                onSubmit={onSearchSubmit}
                buttonLabel="Explorar"
              />

              <div className="grid gap-4 sm:grid-cols-3">
                {[
                  { label: 'Articulos', value: `${totalPosts}+` },
                  { label: 'Categorias', value: `${totalCategories}` },
                  { label: 'Tema caliente', value: 'Agentes IA' },
                ].map((item) => (
                  <div key={item.label} className="surface-muted p-4">
                    <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">
                      {item.label}
                    </p>
                    <p className="mt-3 text-2xl font-semibold text-white">{item.value}</p>
                  </div>
                ))}
              </div>
            </Motion.div>

            <Motion.article
              initial={{ opacity: 0, x: 18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.55, delay: 0.1 }}
              className="surface-muted flex flex-col overflow-hidden"
            >
              <img src={leadPost.coverImage} alt="" className="h-56 w-full object-cover" />
              <div className="space-y-5 p-6">
                <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-cyan-200/70">
                  <span className="inline-flex items-center gap-2">
                    <TrendingUp className="size-3.5" />
                    Destacado
                  </span>
                  <Link to={getCategoryPath(leadPost.category)} className="hover:text-cyan-100">
                    {leadPost.category.replace('-', ' ')}
                  </Link>
                </div>
                <div className="space-y-3">
                  <h2
                    className="text-2xl font-semibold leading-tight text-white md:text-3xl"
                    style={{ fontFamily: 'var(--font-display)' }}
                  >
                    {leadPost.title}
                  </h2>
                  <p className="text-sm leading-7 text-[var(--color-text-secondary)] md:text-base">
                    {leadPost.excerpt}
                  </p>
                </div>
                <div className="flex flex-wrap gap-3">
                  <Link to={getPostPath(leadPost.slug)} className={buttonClassNames()}>
                    Leer articulo
                    <ArrowRight className="size-4" />
                  </Link>
                  <Link
                    to={paths.blog}
                    className={buttonClassNames({ variant: 'secondary', size: 'md' })}
                  >
                    Ir al blog
                  </Link>
                </div>
              </div>
            </Motion.article>
          </div>
        </div>
      </div>
    </section>
  )
}

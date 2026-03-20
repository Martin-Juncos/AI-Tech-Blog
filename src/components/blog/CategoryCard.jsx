import { motion as Motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCategoryPath } from '../../routes/paths.js'
import { getCategoryIconElement } from '../../constants/icons.js'

export function CategoryCard({ category }) {
  return (
    <Motion.article whileHover={{ y: -4 }} transition={{ duration: 0.22 }} className="surface-muted p-5">
      <Link to={getCategoryPath(category.slug)} className="flex h-full flex-col gap-4">
        <div className="flex items-start justify-between">
          <div className="inline-flex size-12 items-center justify-center rounded-2xl border border-cyan-300/20 bg-cyan-400/12 text-cyan-100">
            {getCategoryIconElement(category.slug, 'size-5')}
          </div>
          <span className="text-sm text-cyan-100">{category.totalPosts} posts</span>
        </div>
        <div className="space-y-3">
          <h3
            className="text-xl font-semibold text-white"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {category.name}
          </h3>
          <p className="text-sm leading-7 text-[var(--color-text-secondary)]">
            {category.description}
          </p>
        </div>
        <span className="mt-auto inline-flex items-center gap-2 text-sm font-medium text-cyan-100">
          Explorar categoria
          <ArrowRight className="size-4" />
        </span>
      </Link>
    </Motion.article>
  )
}

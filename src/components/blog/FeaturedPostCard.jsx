import { motion as Motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { getPostPath } from '../../routes/paths.js'
import { formatDate } from '../../utils/formatters.js'

export function FeaturedPostCard({ post }) {
  return (
    <Motion.article
      whileHover={{ y: -6 }}
      transition={{ duration: 0.24 }}
      className="surface-card overflow-hidden"
    >
      <Link to={getPostPath(post.slug)} className="flex h-full flex-col">
        <img src={post.coverImage} alt="" className="h-52 w-full object-cover" />
        <div className="flex flex-1 flex-col gap-4 p-5">
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-cyan-200/70">
            <span>{post.category.replace('-', ' ')}</span>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="space-y-3">
            <h3
              className="text-xl font-semibold leading-tight text-white"
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {post.title}
            </h3>
            <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{post.excerpt}</p>
          </div>
          <div className="mt-auto flex flex-wrap gap-2 pt-2">
            {post.tags.slice(0, 3).map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-[var(--color-text-secondary)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Link>
    </Motion.article>
  )
}

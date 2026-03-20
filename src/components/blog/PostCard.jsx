import { motion as Motion } from 'motion/react'
import { Clock3 } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getPostPath } from '../../routes/paths.js'
import { formatDate } from '../../utils/formatters.js'

export function PostCard({ post, compact = false }) {
  return (
    <Motion.article
      whileHover={{ y: -4 }}
      transition={{ duration: 0.22 }}
      className="surface-muted overflow-hidden"
    >
      <Link to={getPostPath(post.slug)} className={compact ? 'flex h-full gap-4 p-4' : 'flex h-full flex-col'}>
        <img
          src={post.coverImage}
          alt=""
          className={compact ? 'h-28 w-28 rounded-2xl object-cover' : 'h-44 w-full object-cover'}
        />
        <div className={compact ? 'flex-1 space-y-3' : 'flex flex-1 flex-col gap-4 p-5'}>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.22em] text-cyan-200/70">
            <span>{post.category.replace('-', ' ')}</span>
            <span>{formatDate(post.publishedAt)}</span>
          </div>
          <div className="space-y-3">
            <h3
              className={compact ? 'text-lg font-semibold text-white' : 'text-xl font-semibold text-white'}
              style={{ fontFamily: 'var(--font-display)' }}
            >
              {post.title}
            </h3>
            <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{post.excerpt}</p>
          </div>
          <div className="mt-auto flex items-center gap-2 text-xs uppercase tracking-[0.18em] text-slate-400">
            <Clock3 className="size-3.5" />
            {post.readingTime}
          </div>
        </div>
      </Link>
    </Motion.article>
  )
}

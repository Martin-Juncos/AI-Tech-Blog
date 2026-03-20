import { Clock3, FolderOpen, UserRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { getCategoryPath } from '../../routes/paths.js'
import { formatDate } from '../../utils/formatters.js'
import { Tag } from '../ui/Tag.jsx'

export function ArticleMeta({ post }) {
  return (
    <div className="space-y-5">
      <div className="flex flex-wrap gap-4 text-sm text-[var(--color-text-secondary)]">
        <span className="inline-flex items-center gap-2">
          <UserRound className="size-4 text-cyan-300" />
          {post.author}
        </span>
        <span className="inline-flex items-center gap-2">
          <Clock3 className="size-4 text-cyan-300" />
          {post.readingTime}
        </span>
        <Link
          to={getCategoryPath(post.category)}
          className="inline-flex items-center gap-2 transition-colors hover:text-white"
        >
          <FolderOpen className="size-4 text-cyan-300" />
          {post.category.replace('-', ' ')}
        </Link>
        <span>{formatDate(post.publishedAt)}</span>
      </div>

      <div className="flex flex-wrap gap-2">
        {post.tags.map((tag) => (
          <Tag key={tag}>{tag}</Tag>
        ))}
      </div>
    </div>
  )
}

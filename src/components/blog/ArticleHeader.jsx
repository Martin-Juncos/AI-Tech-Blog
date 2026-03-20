import { ArticleMeta } from './ArticleMeta.jsx'

export function ArticleHeader({ post }) {
  return (
    <header className="space-y-8">
      <div className="space-y-5">
        <span className="eyebrow">{post.category.replace('-', ' ')}</span>
        <div className="space-y-4">
          <h1
            className="max-w-4xl text-4xl font-semibold leading-tight text-white md:text-6xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {post.title}
          </h1>
          <p className="max-w-3xl text-lg leading-8 text-[var(--color-text-secondary)] md:text-xl">
            {post.excerpt}
          </p>
        </div>
      </div>

      <img src={post.coverImage} alt="" className="surface-card h-[320px] w-full object-cover md:h-[420px]" />

      <ArticleMeta post={post} />
    </header>
  )
}

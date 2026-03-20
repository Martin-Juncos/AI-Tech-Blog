import { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { ArticleContent } from '../components/blog/ArticleContent.jsx'
import { ArticleHeader } from '../components/blog/ArticleHeader.jsx'
import { NewsletterCard } from '../components/blog/NewsletterCard.jsx'
import { RelatedPosts } from '../components/blog/RelatedPosts.jsx'
import { posts } from '../data/posts.js'
import { getLatestPosts, getPostBySlug, getRelatedPosts } from '../utils/postUtils.js'
import { NotFoundPage } from './NotFoundPage.jsx'

export function BlogPostPage() {
  const { slug } = useParams()
  const post = useMemo(() => getPostBySlug(posts, slug), [slug])

  if (!post) {
    return (
      <NotFoundPage
        title="El articulo que buscas ya no esta aqui."
        description="Puede que la URL haya cambiado o que el contenido todavia no forme parte de esta version del blog."
      />
    )
  }

  const relatedPosts = getRelatedPosts(posts, post, 3)
  const fallbackPosts = getLatestPosts(posts.filter((item) => item.id !== post.id), 3)

  return (
    <section className="section-spacing">
      <div className="container-shell space-y-12">
        <div className="mx-auto max-w-4xl space-y-10">
          <ArticleHeader post={post} />
          <ArticleContent content={post.content} />
        </div>

        <div className="grid gap-8 xl:grid-cols-[1.2fr_0.8fr]">
          <RelatedPosts posts={relatedPosts.length ? relatedPosts : fallbackPosts} />
          <NewsletterCard />
        </div>
      </div>
    </section>
  )
}

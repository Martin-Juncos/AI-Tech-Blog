import { PostCard } from './PostCard.jsx'

export function PostGrid({ posts, compact = false }) {
  return (
    <div className={compact ? 'grid gap-4 md:grid-cols-2' : 'grid gap-6 md:grid-cols-2 xl:grid-cols-3'}>
      {posts.map((post) => (
        <PostCard key={post.id} post={post} compact={compact} />
      ))}
    </div>
  )
}

import { normalizeText } from './formatters.js'

export function sortPostsByDate(list) {
  return [...list].sort((a, b) => new Date(b.publishedAt) - new Date(a.publishedAt))
}

export function getLatestPosts(posts, count = posts.length) {
  return sortPostsByDate(posts).slice(0, count)
}

export function getFeaturedPosts(posts, count = 3) {
  return sortPostsByDate(posts.filter((post) => post.featured)).slice(0, count)
}

export function getTrendingPosts(posts, count = 4) {
  return sortPostsByDate(posts.filter((post) => post.trending)).slice(0, count)
}

export function getPostBySlug(posts, slug) {
  return posts.find((post) => post.slug === slug)
}

export function getPostsByCategory(posts, categorySlug) {
  return sortPostsByDate(posts.filter((post) => post.category === categorySlug))
}

export function filterPosts(posts, query = '', category = '') {
  const normalizedQuery = normalizeText(query.trim())

  return sortPostsByDate(
    posts.filter((post) => {
      const matchesCategory = !category || post.category === category

      if (!matchesCategory) {
        return false
      }

      if (!normalizedQuery) {
        return true
      }

      const haystack = normalizeText(
        [post.title, post.excerpt, post.category, ...(post.tags ?? [])].join(' '),
      )

      return haystack.includes(normalizedQuery)
    }),
  )
}

export function getRelatedPosts(posts, currentPost, count = 3) {
  if (!currentPost) {
    return []
  }

  const currentTags = new Set(currentPost.tags ?? [])

  return posts
    .filter((post) => post.id !== currentPost.id)
    .map((post) => {
      const sharedTags = (post.tags ?? []).filter((tag) => currentTags.has(tag)).length
      const sameCategory = post.category === currentPost.category ? 2 : 0

      return {
        ...post,
        relevance: sameCategory + sharedTags,
      }
    })
    .filter((post) => post.relevance > 0)
    .sort((a, b) => b.relevance - a.relevance || new Date(b.publishedAt) - new Date(a.publishedAt))
    .slice(0, count)
}

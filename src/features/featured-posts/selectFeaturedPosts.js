import { getFeaturedPosts, getLatestPosts, getTrendingPosts } from '../../utils/postUtils.js'

export function selectHomepageCollections(posts) {
  return {
    featured: getFeaturedPosts(posts, 4),
    latest: getLatestPosts(posts, 6),
    trending: getTrendingPosts(posts, 4),
  }
}

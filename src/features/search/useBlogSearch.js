import { useMemo } from 'react'
import { filterPosts } from '../../utils/postUtils.js'

export function useBlogSearch(posts, query, category) {
  return useMemo(() => filterPosts(posts, query, category), [category, posts, query])
}

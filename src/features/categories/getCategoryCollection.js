export function getCategoryCollection(categories, posts) {
  return categories.map((category) => ({
    ...category,
    totalPosts: posts.filter((post) => post.category === category.slug).length,
  }))
}

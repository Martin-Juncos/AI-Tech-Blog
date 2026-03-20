export const paths = {
  home: '/',
  blog: '/blog',
  categories: '/categorias',
  about: '/about',
  contact: '/contacto',
}

export function getPostPath(slug) {
  return `${paths.blog}/${slug}`
}

export function getCategoryPath(slug) {
  return `${paths.categories}/${slug}`
}

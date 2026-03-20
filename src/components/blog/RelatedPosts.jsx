import { SectionHeader } from '../ui/SectionHeader.jsx'
import { PostGrid } from './PostGrid.jsx'

export function RelatedPosts({ posts }) {
  if (!posts.length) {
    return null
  }

  return (
    <section className="space-y-8">
      <SectionHeader
        eyebrow="Seguir leyendo"
        title="Articulos relacionados"
        description="Una seleccion conectada por categoria y etiquetas para seguir explorando el tema."
      />
      <PostGrid posts={posts} compact />
    </section>
  )
}

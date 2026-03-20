import { CategoryCard } from '../components/blog/CategoryCard.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { categories } from '../data/categories.js'
import { posts } from '../data/posts.js'
import { getCategoryCollection } from '../features/categories/getCategoryCollection.js'

export function CategoriesPage() {
  const collection = getCategoryCollection(categories, posts)

  return (
    <section className="section-spacing">
      <div className="container-shell space-y-10">
        <SectionHeader
          eyebrow="Categorias"
          title="Un mapa editorial para navegar mejor"
          description="Cada categoria agrupa temas con suficiente profundidad para que el blog crezca de forma ordenada y mantenible."
        />

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
          {collection.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </div>
    </section>
  )
}

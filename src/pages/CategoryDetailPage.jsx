import { useMemo, useState } from 'react'
import { useParams } from 'react-router-dom'
import { PostGrid } from '../components/blog/PostGrid.jsx'
import { SearchBar } from '../components/ui/SearchBar.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { categories } from '../data/categories.js'
import { posts } from '../data/posts.js'
import { useBlogSearch } from '../features/search/useBlogSearch.js'
import { getPostsByCategory } from '../utils/postUtils.js'
import { NotFoundPage } from './NotFoundPage.jsx'

export function CategoryDetailPage() {
  const { slug } = useParams()
  const category = categories.find((item) => item.slug === slug)
  const [query, setQuery] = useState('')
  const scopedPosts = useMemo(() => getPostsByCategory(posts, slug), [slug])
  const filteredPosts = useBlogSearch(scopedPosts, query, '')

  if (!category) {
    return (
      <NotFoundPage
        title="La categoria que buscas no existe."
        description="Puede que la categoria haya cambiado o aun no este publicada en esta version del blog."
      />
    )
  }

  return (
    <section className="section-spacing">
      <div className="container-shell space-y-10">
        <SectionHeader
          eyebrow="Categoria"
          title={category.name}
          description={category.description}
        />

        <div className="space-y-5">
          <SearchBar
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onSubmit={() => {}}
            placeholder={`Buscar dentro de ${category.name}`}
          />
          <p className="text-sm text-[var(--color-text-secondary)]">
            {filteredPosts.length} articulos en esta categoria
          </p>
        </div>

        {filteredPosts.length ? (
          <PostGrid posts={filteredPosts} />
        ) : (
          <div className="surface-card p-8">
            <h3 className="text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              No hay coincidencias en esta categoria.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)]">
              Prueba otra busqueda para recorrer los articulos ligados a este tema.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

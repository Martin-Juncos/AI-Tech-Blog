import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { PostGrid } from '../components/blog/PostGrid.jsx'
import { SearchBar } from '../components/ui/SearchBar.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { Tag } from '../components/ui/Tag.jsx'
import { categories } from '../data/categories.js'
import { posts } from '../data/posts.js'
import { useBlogSearch } from '../features/search/useBlogSearch.js'

export function BlogPage() {
  const [searchParams, setSearchParams] = useSearchParams()
  const query = searchParams.get('buscar') ?? ''
  const category = searchParams.get('categoria') ?? ''
  const [searchValue, setSearchValue] = useState(query)
  const filteredPosts = useBlogSearch(posts, query, category)

  useEffect(() => {
    setSearchValue(query)
  }, [query])

  const selectedCategory = useMemo(
    () => categories.find((item) => item.slug === category),
    [category],
  )

  function updateParams(nextQuery, nextCategory) {
    const next = new URLSearchParams()

    if (nextQuery) {
      next.set('buscar', nextQuery)
    }

    if (nextCategory) {
      next.set('categoria', nextCategory)
    }

    setSearchParams(next)
  }

  return (
    <section className="section-spacing">
      <div className="container-shell space-y-10">
        <SectionHeader
          eyebrow="Blog"
          title="Todos los articulos"
          description="Busca por conceptos, categorias o etiquetas y recorre el contenido con un filtro liviano y 100% local."
        />

        <div className="space-y-5">
          <SearchBar
            value={searchValue}
            onChange={(event) => setSearchValue(event.target.value)}
            onSubmit={() => updateParams(searchValue.trim(), category)}
          />

          <div className="flex flex-wrap gap-2">
            <Tag active={!category} onClick={() => updateParams(query, '')}>
              Todas
            </Tag>
            {categories.map((item) => (
              <Tag
                key={item.id}
                active={category === item.slug}
                onClick={() => updateParams(query, category === item.slug ? '' : item.slug)}
              >
                {item.name}
              </Tag>
            ))}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--color-text-secondary)]">
          <p>
            {filteredPosts.length} resultados
            {selectedCategory ? ` en ${selectedCategory.name}` : ''}
            {query ? ` para "${query}"` : ''}
          </p>
        </div>

        {filteredPosts.length ? (
          <PostGrid posts={filteredPosts} />
        ) : (
          <div className="surface-card p-8">
            <h3 className="text-2xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
              No encontramos coincidencias.
            </h3>
            <p className="mt-4 max-w-2xl text-sm leading-7 text-[var(--color-text-secondary)]">
              Prueba otra combinacion de palabra clave o categoria. El buscador recorre
              titulo, extracto, etiquetas y categoria.
            </p>
          </div>
        )}
      </div>
    </section>
  )
}

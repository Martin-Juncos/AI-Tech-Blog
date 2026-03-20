import { useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { CategoryCard } from '../components/blog/CategoryCard.jsx'
import { FeaturedPostCard } from '../components/blog/FeaturedPostCard.jsx'
import { HeroSection } from '../components/blog/HeroSection.jsx'
import { NewsletterCard } from '../components/blog/NewsletterCard.jsx'
import { PostCard } from '../components/blog/PostCard.jsx'
import { ToolCard } from '../components/blog/ToolCard.jsx'
import { TrendCard } from '../components/blog/TrendCard.jsx'
import { SectionHeader } from '../components/ui/SectionHeader.jsx'
import { categories } from '../data/categories.js'
import { posts } from '../data/posts.js'
import { tools } from '../data/tools.js'
import { trends } from '../data/trends.js'
import { getCategoryCollection } from '../features/categories/getCategoryCollection.js'
import { selectHomepageCollections } from '../features/featured-posts/selectFeaturedPosts.js'
import { paths } from '../routes/paths.js'

export function HomePage() {
  const navigate = useNavigate()
  const [searchValue, setSearchValue] = useState('')
  const collections = useMemo(() => selectHomepageCollections(posts), [])
  const categoryCollection = useMemo(() => getCategoryCollection(categories, posts), [])

  function handleSearchSubmit() {
    const value = searchValue.trim()
    navigate(value ? `${paths.blog}?buscar=${encodeURIComponent(value)}` : paths.blog)
  }

  return (
    <>
      <HeroSection
        leadPost={collections.featured[0]}
        searchValue={searchValue}
        onSearchChange={(event) => setSearchValue(event.target.value)}
        onSearchSubmit={handleSearchSubmit}
        totalPosts={posts.length}
        totalCategories={categories.length}
      />

      <section className="section-spacing pt-0">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Selecciones"
            title="Articulos destacados"
            description="Una mezcla de analisis, producto, automatizacion y contexto para entender hacia donde se mueve la industria."
            actionLabel="Ver todo el blog"
            actionHref={paths.blog}
          />
          <div className="grid gap-6 lg:grid-cols-3">
            {collections.featured.slice(1).map((post) => (
              <FeaturedPostCard key={post.id} post={post} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing pt-0">
        <div className="container-shell grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
          <div>
            <SectionHeader
              eyebrow="Actualidad"
              title="Ultimos articulos"
              description="Lecturas recientes para seguir el pulso de IA, frontend, herramientas y automatizacion."
            />
            <div className="grid gap-6 md:grid-cols-2">
              {collections.latest.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          </div>

          <div className="space-y-6">
            <SectionHeader
              eyebrow="Tendencias"
              title="Radar editorial"
              description="Senales que vale la pena seguir de cerca."
            />
            <div className="grid gap-4">
              {collections.trending.map((post) => (
                <PostCard key={post.id} post={post} compact />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing pt-0">
        <div className="container-shell">
          <SectionHeader
            eyebrow="Mapa tematico"
            title="Categorias destacadas"
            description="Contenido ordenado por temas para recorrer el blog con una logica mas clara."
            actionLabel="Ver todas las categorias"
            actionHref={paths.categories}
          />
          <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">
            {categoryCollection.slice(0, 4).map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        </div>
      </section>

      <section className="section-spacing pt-0">
        <div className="container-shell grid gap-6 xl:grid-cols-2">
          <div>
            <SectionHeader
              eyebrow="Herramientas"
              title="Recursos y marcos utiles"
              description="Ideas, stacks y conceptos que ayudan a lanzar mejores productos tech."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {tools.map((tool) => (
                <ToolCard key={tool.id} tool={tool} />
              ))}
            </div>
          </div>
          <div>
            <SectionHeader
              eyebrow="Watchlist"
              title="Tendencias para seguir"
              description="Temas que ya estan reordenando la conversacion en equipos de producto y desarrollo."
            />
            <div className="grid gap-4 md:grid-cols-2">
              {trends.map((trend) => (
                <TrendCard key={trend.id} trend={trend} />
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section-spacing pt-0">
        <div className="container-shell">
          <NewsletterCard />
        </div>
      </section>
    </>
  )
}

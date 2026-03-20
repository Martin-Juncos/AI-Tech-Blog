import { Route, Routes } from 'react-router-dom'
import { MainLayout } from '../components/layout/MainLayout.jsx'
import { AboutPage } from '../pages/AboutPage.jsx'
import { BlogPage } from '../pages/BlogPage.jsx'
import { BlogPostPage } from '../pages/BlogPostPage.jsx'
import { CategoriesPage } from '../pages/CategoriesPage.jsx'
import { CategoryDetailPage } from '../pages/CategoryDetailPage.jsx'
import { ContactPage } from '../pages/ContactPage.jsx'
import { HomePage } from '../pages/HomePage.jsx'
import { NotFoundPage } from '../pages/NotFoundPage.jsx'
import { paths } from './paths.js'

export function AppRouter() {
  return (
    <Routes>
      <Route element={<MainLayout />}>
        <Route path={paths.home} element={<HomePage />} />
        <Route path={paths.blog} element={<BlogPage />} />
        <Route path={`${paths.blog}/:slug`} element={<BlogPostPage />} />
        <Route path={paths.categories} element={<CategoriesPage />} />
        <Route path={`${paths.categories}/:slug`} element={<CategoryDetailPage />} />
        <Route path={paths.about} element={<AboutPage />} />
        <Route path={paths.contact} element={<ContactPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}

import { useState } from 'react'
import { Outlet, useMatch } from 'react-router-dom'
import { useScrollToTop } from '../../hooks/useScrollToTop.js'
import { Footer } from './Footer.jsx'
import { MobileMenu } from './MobileMenu.jsx'
import { Navbar } from './Navbar.jsx'
import { ReadingProgressBar } from './ReadingProgressBar.jsx'
import { ScrollToTopButton } from './ScrollToTopButton.jsx'

export function MainLayout() {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const isBlogDetail = Boolean(useMatch('/blog/:slug'))

  useScrollToTop()

  return (
    <div className="min-h-screen">
      <ReadingProgressBar visible={isBlogDetail} />
      <Navbar onOpenMenu={() => setIsMenuOpen(true)} />
      <MobileMenu isOpen={isMenuOpen} onClose={() => setIsMenuOpen(false)} />
      <main className="pt-20">
        <Outlet />
      </main>
      <Footer />
      <ScrollToTopButton />
    </div>
  )
}

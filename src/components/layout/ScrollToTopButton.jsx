import { ArrowUp } from 'lucide-react'
import { useEffect, useState } from 'react'

export function ScrollToTopButton() {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 520)
    }

    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })

    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  if (!visible) {
    return null
  }

  return (
    <button
      type="button"
      onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
      className="interactive-outline fixed bottom-5 right-5 z-40 inline-flex size-12 items-center justify-center rounded-full border border-cyan-300/25 bg-slate-950/80 text-cyan-100 shadow-[0_10px_40px_rgba(3,8,20,0.5)] backdrop-blur-xl hover:bg-cyan-400/12"
      aria-label="Volver al inicio"
    >
      <ArrowUp className="size-5" />
    </button>
  )
}

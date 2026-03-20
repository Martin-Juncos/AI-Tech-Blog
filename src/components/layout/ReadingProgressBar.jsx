import { cn } from '../../utils/cn.js'
import { useReadingProgress } from '../../hooks/useReadingProgress.js'

export function ReadingProgressBar({ visible }) {
  const progress = useReadingProgress()

  return (
    <div
      className={cn(
        'pointer-events-none fixed inset-x-0 top-0 z-50 h-1 bg-transparent transition-opacity duration-300',
        visible ? 'opacity-100' : 'opacity-0',
      )}
      aria-hidden="true"
    >
      <div
        className="h-full bg-gradient-to-r from-cyan-300 via-cyan-400 to-sky-500 shadow-[0_0_30px_rgba(34,211,238,0.45)] transition-[width] duration-150"
        style={{ width: `${progress}%` }}
      />
    </div>
  )
}

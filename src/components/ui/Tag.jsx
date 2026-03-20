import { cn } from '../../utils/cn.js'

export function Tag({ children, className, active = false, onClick, type = 'button' }) {
  if (onClick) {
    return (
      <button
        type={type}
        onClick={onClick}
        className={cn(
          'interactive-outline inline-flex items-center rounded-full border px-3 py-1 text-sm transition-colors',
          active
            ? 'border-cyan-300/60 bg-cyan-400/18 text-white'
            : 'border-white/10 bg-white/5 text-[var(--color-text-secondary)] hover:border-cyan-400/30 hover:text-white',
          className,
        )}
      >
        {children}
      </button>
    )
  }

  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-[var(--color-text-secondary)]',
        className,
      )}
    >
      {children}
    </span>
  )
}

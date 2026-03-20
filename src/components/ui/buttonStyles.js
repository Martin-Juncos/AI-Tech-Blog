import { cn } from '../../utils/cn.js'

export function buttonClassNames({ variant = 'primary', size = 'md', fullWidth = false } = {}) {
  const variants = {
    primary:
      'bg-cyan-400 text-slate-950 hover:bg-cyan-300 shadow-[0_10px_30px_rgba(34,211,238,0.22)]',
    secondary:
      'border border-white/12 bg-white/6 text-white hover:border-cyan-400/40 hover:bg-cyan-400/10',
    ghost: 'bg-transparent text-[var(--color-text-secondary)] hover:bg-white/6 hover:text-white',
  }

  const sizes = {
    sm: 'h-10 px-4 text-sm',
    md: 'h-11 px-5 text-sm md:text-[0.95rem]',
    lg: 'h-12 px-6 text-base',
  }

  return cn(
    'interactive-outline inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-all duration-200',
    variants[variant],
    sizes[size],
    fullWidth && 'w-full',
  )
}

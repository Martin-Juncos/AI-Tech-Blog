import { cn } from '../../utils/cn.js'

export function Input({ className, ...props }) {
  return (
    <input
      className={cn(
        'interactive-outline h-12 w-full rounded-2xl border border-white/10 bg-slate-950/40 px-4 text-white placeholder:text-slate-400 transition-colors focus:border-cyan-400/40',
        className,
      )}
      {...props}
    />
  )
}

import { TrendingUp } from 'lucide-react'

export function TrendCard({ trend }) {
  return (
    <article className="surface-muted flex h-full flex-col gap-4 p-5">
      <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-cyan-200/70">
        <TrendingUp className="size-4" />
        {trend.tag}
      </div>
      <div className="space-y-3">
        <h3 className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
          {trend.title}
        </h3>
        <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{trend.description}</p>
      </div>
      <span className="mt-auto text-sm font-medium text-cyan-100">{trend.linkOrLabel}</span>
    </article>
  )
}

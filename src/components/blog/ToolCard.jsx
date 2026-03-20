import { Wrench } from 'lucide-react'

export function ToolCard({ tool }) {
  return (
    <article className="surface-muted flex h-full flex-col gap-4 p-5">
      <div className="inline-flex size-11 items-center justify-center rounded-2xl border border-cyan-300/22 bg-cyan-400/12 text-cyan-100">
        <Wrench className="size-5" />
      </div>
      <div className="space-y-3">
        <p className="text-xs uppercase tracking-[0.22em] text-cyan-200/70">{tool.category}</p>
        <h3 className="text-xl font-semibold text-white" style={{ fontFamily: 'var(--font-display)' }}>
          {tool.name}
        </h3>
        <p className="text-sm leading-7 text-[var(--color-text-secondary)]">{tool.description}</p>
      </div>
      <span className="mt-auto text-sm font-medium text-cyan-100">{tool.linkOrLabel}</span>
    </article>
  )
}

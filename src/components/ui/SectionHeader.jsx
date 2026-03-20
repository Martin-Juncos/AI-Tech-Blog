import { motion as Motion } from 'motion/react'
import { Link } from 'react-router-dom'
import { buttonClassNames } from './buttonStyles.js'

export function SectionHeader({ eyebrow, title, description, actionLabel, actionHref }) {
  return (
    <Motion.div
      initial={{ opacity: 0, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.45 }}
      className="mb-8 flex flex-col gap-4 md:mb-10 md:flex-row md:items-end md:justify-between"
    >
      <div className="max-w-2xl space-y-3">
        {eyebrow ? <span className="eyebrow">{eyebrow}</span> : null}
        <div className="space-y-3">
          <h2
            className="text-3xl font-semibold tracking-tight text-white md:text-4xl"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            {title}
          </h2>
          {description ? (
            <p className="text-base leading-7 text-[var(--color-text-secondary)] md:text-lg">
              {description}
            </p>
          ) : null}
        </div>
      </div>
      {actionLabel && actionHref ? (
        <Link to={actionHref} className={buttonClassNames({ variant: 'secondary', size: 'sm' })}>
          {actionLabel}
        </Link>
      ) : null}
    </Motion.div>
  )
}

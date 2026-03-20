import { cn } from '../../utils/cn.js'
import { buttonClassNames } from './buttonStyles.js'

export function Button({
  children,
  className,
  variant = 'primary',
  size = 'md',
  fullWidth = false,
  type = 'button',
  ...props
}) {
  return (
    <button
      type={type}
      className={cn(buttonClassNames({ variant, size, fullWidth }), className)}
      {...props}
    >
      {children}
    </button>
  )
}

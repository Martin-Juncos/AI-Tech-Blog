import { Search } from 'lucide-react'
import { Button } from './Button.jsx'
import { Input } from './Input.jsx'

export function SearchBar({
  value,
  onChange,
  onSubmit,
  placeholder = 'Buscar articulos, categorias o etiquetas',
  buttonLabel = 'Buscar',
}) {
  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit?.()
      }}
      className="surface-muted flex flex-col gap-3 p-3 md:flex-row md:items-center"
      role="search"
      aria-label="Buscador del blog"
    >
      <div className="relative flex-1">
        <Search
          className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400"
          aria-hidden="true"
        />
        <Input
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          className="pl-11"
        />
      </div>
      <Button type="submit">{buttonLabel}</Button>
    </form>
  )
}

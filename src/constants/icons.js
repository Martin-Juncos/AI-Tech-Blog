import { createElement } from 'react'
import {
  Atom,
  Bot,
  BrainCircuit,
  Cable,
  Code2,
  Newspaper,
  Sparkles,
  SquareTerminal,
} from 'lucide-react'

export const categoryIcons = {
  'inteligencia-artificial': Bot,
  'machine-learning': BrainCircuit,
  'herramientas-ia': Sparkles,
  'desarrollo-web': Code2,
  automatizacion: Cable,
  'noticias-tech': Newspaper,
  tutoriales: SquareTerminal,
  opinion: Atom,
}

export function getCategoryIcon(slug) {
  return categoryIcons[slug] ?? Sparkles
}

export function getCategoryIconElement(slug, className) {
  return createElement(getCategoryIcon(slug), { className })
}

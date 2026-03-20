# AI Tech Blog - AGENTS.md

## Proposito del proyecto

AI Tech Blog es un producto `frontend-only` construido como blog editorial sobre tecnologia e inteligencia artificial. La prioridad es ofrecer una experiencia de lectura moderna, profesional, clara y escalable, con identidad visual tecnologica y fuerte foco en legibilidad.

## Stack real

- React
- Vite
- JavaScript
- Tailwind CSS
- React Router DOM
- Motion
- Lucide React

## Estructura principal

```txt
src/
  app/
  assets/
    images/
    icons/
  components/
    layout/
    ui/
    blog/
  pages/
  features/
    search/
    categories/
    featured-posts/
  data/
  routes/
  hooks/
  utils/
  constants/
  styles/
```

## Comandos principales

- `npm.cmd install`
- `npm.cmd run dev`
- `npm.cmd run build`
- `npm.cmd run preview`
- `npm.cmd run lint`

## Restricciones del proyecto

- Este proyecto es estrictamente `frontend-only`.
- No agregar backend, base de datos, autenticacion ni panel admin sin una justificacion explicita.
- No consumir APIs externas en esta etapa.
- No introducir nuevas dependencias si el stack actual ya resuelve el problema.
- Los datos iniciales viven en `src/data`.
- El contenido mock debe mantenerse centralizado y reutilizable.

## Reglas de arquitectura

- Separar paginas, layout y componentes reutilizables.
- Mantener el contrato de rutas centralizado en `src/routes`.
- Evitar strings de rutas hardcodeados en multiples componentes.
- Mantener la logica de filtrado, busqueda y seleccion de contenido en `features/`, `hooks/` o `utils/`, no mezclada en componentes grandes.
- Preferir componentes pequenos y compuestos antes que vistas monoliticas.
- Reutilizar primitives de UI antes de crear variantes paralelas.

## Reglas visuales

- La estetica debe ser moderna, oscura, editorial y tecnologica.
- El acento principal debe mantenerse en cian/azul.
- Las animaciones con Motion deben ser sutiles y no interferir con la lectura.
- El foco principal es legibilidad, orden editorial y escalabilidad.
- Preservar buena jerarquia tipografica, contraste y ritmo visual.

## Criterios para validar cambios

Antes de cerrar una tarea relevante verificar:

- `build` exitoso
- `lint` sin errores
- rutas principales navegables
- datos mock funcionando desde `src/data`
- responsive correcto en mobile, tablet y desktop
- baseline de accesibilidad razonable en navegacion, formularios, cards y detalle de articulo

## Reglas de mantenimiento

- Si cambia el stack, la estructura o los comandos, actualizar este archivo.
- Si aparece una nueva capa tecnica, documentar primero su razon de existir.
- No dejar documentacion heredada del scaffold de Vite.

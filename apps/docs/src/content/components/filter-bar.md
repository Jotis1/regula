---

name: FilterBar
description: "Barra encima de una tabla o lista: vista rápida, búsqueda, botón de filtros y filtros activos."
interactive: true
astroNote: "Sus avisos (`onSearchChange`, `onRemoveFilter`, `onClear`…) son funciones y la vista rápida necesita JavaScript: envuélvela en un `.tsx` y úsala con `client:load`."
---

**Tipos.** Los ocho del Figma (`Filters bar`, `12232:376165`), plantillas sobre las mismas props. `simple` (búsqueda, `dates` y Filtros), `tabs-search` (el de por defecto: vistas, búsqueda, `extra` y Filtros), `tabs-date` (vistas, `dates` y Filtros), `date` (`extra` con los atajos de fecha y `dates`; búsqueda y Filtros), `dropdowns` (`fields` con su etiqueta y «Limpiar todo»), `dropdowns-date` (además `dates`, «Más filtros» y la lupa) y `advanced`, el constructor de condiciones (campo, operador y valor, con añadir y quitar): sin condiciones es el «inactivo» del Figma y con ellas el «activo». En una barra estrecha (container queries), Filtros queda en icono, la búsqueda ocupa el ancho y el constructor pasa a un solo botón «Filtros (N)».

**Botones.** «Filtros», «Limpiar todo» y la lupa solo salen si pasas su función: `onOpenFilters`, `onClear` y `onOpenSearch`. En `advanced`, si la barra es estrecha y no hay `onOpenFilters`, las condiciones se editan en la propia barra: campo y operador arriba, y debajo el valor con su X.

**Buscador.** En los tipos que lo llevan, sale con `search`, `searchValue` u `onSearchChange`.

**Buscar desde la app.** `searchValue` es el texto del buscador: guárdalo en `onSearchChange` y pasa `""` para vaciarlo. Con él, un «Quitar filtros» de la pantalla vacía quita también la búsqueda ([CMP-005](/standards/components/#cmp-005)). Sin `searchValue`, el buscador lleva su propio texto.

**En estrecho.** El buscador ocupa todo el ancho de su fila.

**Ancho.** Ocupa el de su contenedor. Dentro de un `flex`, si lo envuelves en un `div`, dale ancho a ese `div` (`w-full` o `flex-1`): sin él se queda en 256 px.

**Reglas.** Los filtros aplicados se ven siempre, como `Tag` con su X, y hay un "Limpiar todo". El botón Filtros muestra cuántos hay activos. Para filtrar, pasa un `FilterMenu` en `extra`: se abre junto a su botón y la lista sigue a la vista. `onOpenFilters` es para cuando no caben en un menú, con `FilterPanel` en un `Slideout`.

**Accesibilidad.** Cada campo de `fields` es un grupo con su etiqueta, que se lee antes que el control. Con filtros activos el botón se anuncia como "Filtros 2". Cada X se llama "Quitar" seguido del filtro.

**Textos.** `labels` cambia "Vista", "Buscar", "Filtros" y "Limpiar todo"; el placeholder del buscador es `labels.searchPlaceholder`, y sin él, el texto de `search`.

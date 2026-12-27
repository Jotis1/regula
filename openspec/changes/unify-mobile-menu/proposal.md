# Un solo menú en el móvil

## Why

En el móvil, `HeaderNav` y `SidebarNav` abren menús distintos: cambian el alto de la barra, los márgenes, el ancho del panel y cómo se marca la página actual. Si una web tiene los dos, salen dos barras con dos botones de menú.

La web de Regula lo evitó con un menú hecho a mano, que lleva dos buscadores con letra distinta, dos fondos y otro margen. Eso va contra `AGT-013`: ya había un componente para ello.

## What Changes

**Un menú para los dos componentes**

- `HeaderNav` y `SidebarNav` con `responsive` usan por dentro el mismo menú, con el aspecto de `SidebarNav`.
- La barra mide 56 px. Al abrir, la marca y el botón no se mueven, y el menú tapa la pantalla bajo la barra. La página de detrás no se desplaza.
- Se cierra con la X, con Escape o al elegir un enlace.

**Una sola regla para las filas**

- Con flecha, la fila se abre. Sin flecha, lleva a su página. Pueden ir mezcladas en la misma lista.
- En `HeaderNav`, el enlace y el botón aparte de una sección pasan a ser una sola fila. La página de la sección es el primer enlace de su lista.

**Cabecera y lateral a la vez**

- Hay una sola barra, la de la cabecera. Lo del lateral va dentro de su sección, con un máximo de tres niveles.
- Si estás en una sección con lateral que no está en la cabecera, como los ajustes de la cuenta, sale abajo y abierta mientras estás en ella.

**La web de Regula**

- Usa el menú de `HeaderNav`. Se borra el hecho a mano, con su segundo buscador y su selector de tema repetido.
- En el móvil, los grupos de Componentes se despliegan y llevan a cada componente.

## Capabilities

### Modified Capabilities

- `component-library`: `HeaderNav` y `SidebarNav`.
- `docs-site`: el menú móvil y el selector de tema.

## Impact

- `@jotis-me/react`: changeset `minor`. Cambia el aspecto del menú móvil de `HeaderNav`, y el de `SidebarNav` pasa a tapar la página en vez de empujarla. En el escritorio no cambia nada.
- Lo que la PR 168 trajo a `HeaderNav` en el móvil (enlace y botón aparte) no se ha publicado: ninguna app lo nota.
- `apps/docs`: se borran `MobileMenu.tsx` y el árbol del lateral para el móvil. Cambian las fichas, los tests y las capturas de los dos componentes.

## Fuera de este cambio

- Filtrar la lista del menú en el móvil: la lupa de la barra ya encuentra cada componente.
- `MarketingNav`: pasa a `HeaderNav` en el cambio `merge-marketing-nav`.
- Quitar `mobileBar` de `HeaderNav`: la web deja de usarla, pero una app puede tenerla.

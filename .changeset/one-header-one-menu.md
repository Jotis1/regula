---
"@jotis-me/react": minor
---

Una sola cabecera y un solo menú en el móvil: `MarketingNav` pasa a ser parte de `HeaderNav`.

- `HeaderNav`: un elemento con `panel` abre un menú grande, bajo su botón o a todo el ancho con `menu="full-width"`. En el móvil se ve como una sección más, sin las descripciones. También gana `floating` y `previewItem`.
- `HeaderNav` y `SidebarNav` con `responsive` abren el mismo menú en el móvil. Cubre la pantalla bajo la barra, admite tres niveles y enseña la página actual.
- `HeaderNav`: en el móvil, tocar una sección con subsecciones la despliega. Su página es la primera fila, «Ir a Proyectos», si ninguna subsección lleva a ella.
- `HeaderNav`: `mobile.section` añade al menú una sección que no está en la cabecera. `mobileActions="menu"` lleva las acciones al pie del menú.
- `HeaderNav`: sin nada que enseñar en el menú, no hay botón de menú.
- `SidebarNav`: en el móvil, el menú es un diálogo que atrapa el foco y se cierra con Escape. Si un test buscaba sus enlaces dentro de la barra, ahora están en el diálogo «Principal».
- `MarketingNav` se retira. Cambia el nombre por `HeaderNav` y sus props según esta tabla. La barra pasa de 72 a 64 px de alto.

| `MarketingNav` | `HeaderNav` |
| --- | --- |
| `items` con `panel`, `menu`, `floating`, `previewItem` | Igual |
| `type="simple"` o `"simple-with-footer"` | Quítalo |
| `type="featured-card"`, `"simple-2-col"` o `"simple-2-col-with-footer"` | `width: "md"` en cada `panel` |
| `type="featured-posts"` | `width: "lg"` en cada `panel` |
| `type="2-col-with-links-and-footer"` | `width: "xl"` en cada `panel` |
| `type="blog-posts-with-sidebar"` | `asideLeft: true` en cada `panel` |
| Los demás `type` | Quítalos |
| `mobileLinks` | `mobile={{ footerItems }}` |
| `actions`, al pie del menú en el móvil | `actions` con `mobileActions="menu"` |
| Tipos `MarketingNavItem`, `MarketingNavPanel` y `MarketingNavMenu` | `HeaderNavItem`, `HeaderNavPanel` y `HeaderNavMenu` |

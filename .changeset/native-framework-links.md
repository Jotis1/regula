---
"@jotis-me/react": minor
---

Los enlaces de Regula usan el de Next.js con una línea, y pueden abrirse en otra pestaña.

- `RegulaNext`, en la entrada nueva `@jotis-me/react/next`: ponlo una vez en `app/layout.tsx`, alrededor de la app, y los enlaces de todos los componentes y de los menús cambian de página sin recargarla. `prefetch={false}` apaga la carga por adelantado.
- `RegulaLinks`: lo mismo para cualquier otro router, con su componente de enlace.
- `target` en los enlaces de `Footer`, `HeaderNav`, `SidebarNav`, `Dropdown`, `LinkCard`, `BlogPostCard`, `JobPostCard` y `TeamMemberCard`. Con `_blank`, un lector de pantalla oye que se abren en otra pestaña, también en `Button` y los demás enlaces. Si ya lo escribías tú en el texto, quítalo para que no se oiga dos veces.
- `BlogPostCard`, `Testimonial`, `TeamMemberCard`, `InlineCTA`, `Notification`, `NavMenu.Card` y la vista previa de un enlace en `Message`: la imagen de `next/image` y las de `astro:assets` llenan su hueco.

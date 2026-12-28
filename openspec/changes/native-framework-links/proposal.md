# Los enlaces y las imágenes de cada framework

## Why

Los enlaces de Regula son `<a>` normales. En una app de Next.js, cada uno recarga la página entera: se pierde el estado, se vuelve a cargar todo y no se adelanta la carga de la siguiente. Next.js tiene `next/link` para eso, y hoy no hay forma de que `Footer`, `HeaderNav` o `SidebarNav` lo usen. Tampoco se puede pedir que un enlace a otra web se abra en otra pestaña.

## What Changes

**Next.js, con una línea**
- Entrada nueva `@jotis-me/react/next`, con `RegulaNext`. Se pone una vez en `app/layout.tsx`, alrededor de la app, y todos los enlaces de Regula que tiene debajo pasan a ser `next/link`.
- También los de los menús, que hoy navegan por su cuenta.
- `prefetch={false}` apaga la carga por adelantado en toda la app.

**Otros frameworks**
- `RegulaLinks`, en la entrada principal, recibe cualquier componente de enlace. `RegulaNext` es eso mismo, ya preparado para Next.js.
- En Astro no hace falta nada de esto: no tiene componente de enlace y usa `<a>`. La guía explica la línea de `astro.config.mjs` que adelanta la carga de todos.

**Otra pestaña**
- Los enlaces que se pasan como datos admiten `target`, y un lector de pantalla oye que se abren en otra pestaña.

**Imágenes**
- Los componentes con una imagen grande, como `BlogPostCard`, `Testimonial` o `InlineCTA`, ya admiten la de Next.js o la de Astro, porque reciben un nodo. La guía de instalación explica cómo, y un test en cada ejemplo comprueba que llena su hueco.

## Capabilities

### Modified Capabilities

- `component-library`: todos los componentes con enlaces, y las imágenes de los que reciben una.
- `package-distribution`: la entrada `@jotis-me/react/next`.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe nada: sin `RegulaNext`, los enlaces siguen como hoy. `next` pasa a ser una dependencia opcional.
- `examples/next` y `examples/astro`: lo usan, con tests.
- `apps/docs`: guía de instalación, fichas y README.

## Fuera de este cambio

- Cambiar solas todas las imágenes por la de Next.js. Falla con una web que la app no haya autorizado, y en una foto pequeña, como la de `Avatar`, apenas se gana.
- La tipografía con `next/font`.

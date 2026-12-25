# Design

## Context

- `TOKENS`, la expresión de `CodeSnippet`, vuelve a leer el resto del texto en cada `/*` o comilla sin cerrar.
- Todas las gráficas toman el color de `seriesColor` (`internal/chart.tsx`), y tres sitios lo escriben en `background`: `ChartLegend`, `chart-tip` y `round-chart`.
- React asigna los estilos uno a uno en el navegador, pero en el servidor los escribe como texto. Por eso un punto y coma solo hace daño en el servidor.

## Goals / Non-Goals

**Goals:** arreglar cada fallo en el código compartido, sin props ni dependencias nuevas.

**Non-Goals:** validar por la app lo que escriben sus usuarios.

## Decisions

**1. `CodeSnippet`: lo que no se cierra llega hasta el final.** Se cambia solo la expresión. Probada con 200 KB, pasa de 1,3 y 9,2 segundos a menos de 1 ms. No hace falta un límite de tamaño. Un comentario o una cadena sin cerrar se verá coloreado hasta el final, como en un editor.

**2. Color en `seriesColor`.** Si el texto lleva `;`, `{`, `}` o `url(`, se usa el de la paleta. Además, los tres sitios pasan a `backgroundColor`, que no carga imágenes. Los `var(--…)` siguen valiendo.

**3. `ticks`: un rango demasiado pequeño cuenta como cero.** Si el paso sale cero o no es finito, la escala es la de una gráfica sin datos.

**4. `VideoPlayer`: `<img alt="">`** con `object-cover`, en vez de escapar el texto dentro de `url()`.

**5. `SubscribeCard`: `method="post"`** en el formulario. Sin JavaScript la suscripción sigue sin llegar, y la ficha lo dice: el componente necesita `client:load`.

**6. `StreamEvents`:** el texto usa el mismo valor de reserva que ya usa el icono, en `internal/stream.ts`.

**7. Artefacto:** el `jsx` de `bundle.ts` quita un `href` con esquema `javascript:`, también con espacios o saltos de línea en medio, que el navegador ignora. Cubre todos los componentes a la vez.

**8. `/mcp`:** el origen de la petición vale si es el dominio de producción, el del despliegue de Vercel o el equipo local. Si no, se usa el de producción. No se usa siempre el de producción porque una vista previa tiene que enseñar sus propios datos.

**9. Diez mensajes por petición.** El SDK admite 100. Se rechaza antes de cargar datos.

## Risks / Trade-offs

- [Cambia el aspecto del póster] → Las capturas aprobadas de `VideoPlayer` lo comparan.
- [Un cliente de MCP que mande más de 10 mensajes juntos] → Recibe un error que dice el límite. Las versiones recientes del protocolo ya no agrupan mensajes.
- [El límite de peticiones por minuto de `/mcp` vive en Vercel] → No está en el repo y no se ha podido comprobar. Va en las tareas.

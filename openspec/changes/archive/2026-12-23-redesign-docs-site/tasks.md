# Tasks

## 1. Normas

- [x] 1.1 Añadir a `STA-003` la excepción de presentar el producto con sus cuatro condiciones, un ejemplo bueno (portada con muestra y movimiento reducido) y uno malo (adorno que se desplaza), y su dibujo; verificar que los tests de la fuente de normas pasan y que la página del área la enseña en claro y en oscuro
- [x] 1.2 Mover las cinco normas de `stream.yaml` al final de `components.yaml` como `CMP-010` a `CMP-014`, borrar `stream.yaml`, pasar sus dibujos al fichero de componentes y quitar el área de la lista de áreas; verificar que `/standards.json` tiene 27 áreas y 208 normas
- [x] 1.3 Cambiar cada cita de `STM-` en normas, fichas, guía del artefacto (`scripts/artifact/src/guide.ts`), tests y textos; verificar con una búsqueda que `STM-` no queda fuera de `reference/`, `openspec/` y el changelog
- [x] 1.4 Actualizar los tests del MCP y de la guía que fijan áreas y cifras, y anotar el cambio en el historial del contrato; verificar que `bun run test` pasa en `apps/docs` y en `scripts/artifact`

## 2. Stream como tipo de componente

- [x] 2.1 Quitar la sección `stream` de `SECTIONS` y de `docNav`, y pasar sus grupos a Componentes al final, con etiquetas que no choquen; verificar con un test que `sectionOf("/components/stream-alert/")` es `components`
- [x] 2.2 Repasar cabecera, menú móvil, índice de componentes, búsqueda y textos que nombran Stream como sección; verificar con e2e que a 1024 px caben las cuatro secciones y que la página de `StreamAlert` abre su grupo en la navegación lateral

## 3. Marca

- [x] 3.1 Poner «jotis.me» en Bricolage bold con «Regula» al lado en la cabecera, el pie y el menú móvil, y ajustar los `aria-label`; verificar con e2e en 1440 y 390 px, en claro y en oscuro
- [x] 3.2 Revisar que el icono de app usa el tamaño y la variante que piden `BRA-002` y `BRA-005` en cabecera, pie y portada; verificar leyendo las dos normas y comparando con una captura

## 4. Portada

- [x] 4.1 Rehacer `index.astro`: titular centrado sin antetítulo, frase con las cifras del build, campo de búsqueda con `Kbd` y búsquedas frecuentes que abren la búsqueda con el término; verificar con e2e que la búsqueda se abre y que encima del `h1` no hay texto
- [x] 4.2 Crear la isla de las tarjetas con el bucle de pasos declarado, el puntero medido sobre cada tarjeta, el enfoque de la tarjeta en uso y el enfoque al pasar el ratón por CSS; verificar con un test del bucle (orden de pasos y estado tras cada uno) y con e2e que el interruptor cambia y su tarjeta se enfoca
- [x] 4.3 Añadir las tarjetas propias de la suite (`StreamAlert`, `StreamGoal`, `AppIcon`, `Kbd`, `Badge`) hasta llegar al menos a diez, sin `Carousel`, `CalendarView`, `ColorPicker` ni `StreamScene`; verificar con e2e que hay diez o más y dos del directo
- [x] 4.4 Movimiento reducido, `aria-hidden` e `inert` en las tarjetas, y pausa del bucle con la pestaña oculta o la portada fuera de la vista; verificar con e2e que con movimiento reducido nada cambia en tres segundos y que el tabulador va de la cabecera al campo de búsqueda
- [x] 4.5 Disposición estrecha: columna de cinco tarjetas bajo el buscador con desvanecido, sin puntero, cargando solo sus componentes; verificar con e2e a 390 px que no hay desplazamiento horizontal y que el campo mide 16 px de texto
- [x] 4.6 Resto de la portada: conservar la historia de las reglas, la comparación de claro y oscuro, la instalación, el mapa y la suite, quitando todos los antetítulos; verificar con e2e que ningún título de sección lleva texto encima y que los e2e de la historia y de la comparación siguen pasando
- [x] 4.7 Medir el JavaScript de `/` y ajustar el límite si hace falta, con la cifra anotada; verificar que el paso de peso por página pasa
- [ ] 4.8 Mirar la portada con movimiento reducido, en claro, oscuro y 390 px. No tiene capturas aprobadas en `e2e/visual/approved/`, así que no hay ninguna que regenerar. Pendiente en móvil y en oscuro con movimiento reducido

## 5. Repaso de las páginas contra las normas de diseño

- [x] 5.1 Quitar los tamaños de texto a mano (`text-[13px]` en `PropsTable`, `Playground` y `toc`) y usar la escala; verificar que la búsqueda de `text-\[` en `apps/docs/src` no da resultados
- [x] 5.2 Pasar los anchos entre corchetes a la escala y al token `max-w-paragraph` (`LAY-001`, `LAY-003`, `TYP-004`), con el mismo valor en píxeles. `Base.astro` sigue con `max-w-container`, el token que usa `Container`, porque ahí el relleno lo pone la rejilla del lateral
- [ ] 5.3 Repasar cada tipo de página (componente, composiciones, lienzo, índice de componentes, iconos y sus cinco galerías, normas, área, instalación, MCP, historial y 404) contra las áreas de diseño, en claro, oscuro y 390 px, y arreglar lo que incumpla; entregar en la PR la lista de norma, página y arreglo. Pendiente: a ojo solo se han mirado portada, componente, índice de componentes, iconos de línea, normas, área e instalación, y casi todas en un solo tema; el resto lo cubren los e2e de accesibilidad en los dos temas y el de ancho a 390 px
- [x] 5.4 Añadir a `check:dev` la búsqueda de tamaños de texto y colores a mano en la web y de iconos de línea de más de 24 px en el paquete, con su test; verificar que falla con un `text-[13px]` de prueba y pasa en el repo

## 6. Pendiente de las normas del `.fig`

- [x] 6.1 Bajar a 24 px o pasar a `FeaturedIcon` los iconos de 28 y 32 px de `ActivityFeed`, `Table`, `InlineCTA`, `Message`, `VideoPlayer` y la composición de `Slideout`; verificar con 5.4 y con las capturas aprobadas, que pasan sin regenerar
- [x] 6.2 Quitar el rojo de «Quitar» en las dos composiciones que incumplen `CMP-004`; verificar con sus capturas
- [x] 6.3 Añadir el changeset de `@jotis-me/react`; verificar que `check:dev` lo acepta

## 7. Artefacto para Claude Design

- [x] 7.1 Exponer los iconos en `window.Jotis.icons` desde la entrada del bundle y explicarlo en la guía; verificar con un test que `Jotis.icons.SearchLg` existe y que el bundle no pasa de 6 MB
- [x] 7.2 Añadir a la hoja las variables de tamaño, interlineado y familias del tema de tokens; verificar con un test que cada una está con el mismo valor que en `@jotis-me/tokens`
- [x] 7.3 Generar el artefacto y pasar sus e2e; verificar que los 273 siguen en verde

## 8. Auditoría: paquete de componentes

- [x] 8.1 `DatePicker`: añadir `onOpenChange` para que un `open` controlado se pueda cerrar, y dejar que «Aplicar» se active con `range` y `times` a la vez; verificar con un test que Escape y «Cancelar» avisan al padre
- [x] 8.2 `Pagination`: acotar la página actual al total; verificar con un test que al bajar `total` de 5 a 3 estando en la 5 se puede volver atrás
- [x] 8.3 `FileUpload`: aplicar `accept` y `multiple` también a lo que se suelta; verificar con un test que soltar tres archivos con `accept="image/*"` y sin `multiple` entrega solo la imagen
- [x] 8.4 `Table`: que una celda `select` siga el valor de su fila cuando cambian las filas; verificar con un test que tras cambiar de página enseña el valor nuevo
- [x] 8.5 `CalendarView`: no recolocar el desplazamiento en cada render; verificar con un test que un render del padre no cambia `scrollTop`
- [x] 8.6 `VideoPlayer` y el audio del chat: recoger el rechazo de `play()` y llevar el estado del audio con `onPlay` y `onPause`; verificar con un test que un `play()` rechazado deja el botón en «Reproducir»
- [x] 8.7 `Banner`: `suppressHydrationWarning` en la cuenta atrás, como `StreamCountdown`; verificar con el test de render en servidor
- [x] 8.8 `CommandMenu`: buscar sin distinguir tildes; verificar con un test que «configuracion» encuentra «Configuración»
- [x] 8.9 `TagInput`: partir por comas lo que se pega; verificar con un test que pegar «rojo,verde» crea dos etiquetas
- [x] 8.10 Arreglos de una línea: «1 mes» en los textos del directo, redondeo de `formatBytes` en el salto de unidad y `CodeSnippet` con `tabs` vacío; verificar con un test por cada uno
- [x] 8.11 Un solo `NativeSelect` para `FilterBar` y las reglas de filtro. `Table` y `Pagination` se quedan con el suyo: su relleno, su punto de estado y sus valores numéricos son distintos; verificar que las capturas no cambian
- [ ] 8.12 `Input` y `Breadcrumbs`: cargar en diferido el selector y el desplegable opcionales, y bajar sus límites de tamaño; verificar que el presupuesto de `Input` baja y que sus tests y capturas pasan. No se hace: con `React.lazy` el HTML del servidor trae el hueco y no el selector, y una página de Astro sin isla se quedaría así para siempre. Hace falta una entrada aparte para el selector, que es una decisión de API

## 9. Auditoría: web

- [x] 9.1 MCP: longitud máxima de 200 en `query`, `area` y `group`; verificar con un test que una consulta de 201 caracteres se rechaza
- [x] 9.2 Fragmentos de código: importar todos los componentes del catálogo y los logos que usa cada fragmento; verificar con un test que ningún fragmento usa un componente sin importarlo
- [x] 9.3 Galerías de iconos: que `?icon=` seleccione en todas, no solo en la de línea; verificar con e2e que `/icons/flags/?icon=es` abre España
- [x] 9.4 Índice de la búsqueda: construirlo con las mismas listas que `/tokens.json` y `/icons.json` y borrar `colorGroups` si queda sin uso; verificar con un test que `width-xl` y una bandera están en el índice
- [x] 9.5 Búsqueda global y filtro lateral: casar todas las palabras en cualquier orden, como el índice de componentes y el MCP; verificar con un test que «texto campo» encuentra `Input`
- [x] 9.6 Búsqueda: descartar resultados de texto que llegan tarde para otra consulta; verificar con un test del orden de llegada
- [x] 9.7 CSP: añadir los hashes de los scripts de tema a `script-src`; verificar con el test de cabeceras de seguridad sobre la web construida
- [x] 9.8 Borrar las exportaciones sin uso (`verificationText`, `isDark`, `TOC_LINK`; `TokenCategory` se queda, porque ahora la usa el índice de búsqueda) y mover los cinco `*Test.tsx` junto a sus páginas de prueba; verificar que typecheck y los e2e que los abren pasan

## 10. Auditoría: scripts, CI y paquetes

- [x] 10.1 Comprobación de changesets: contar como publicado lo que cambia en `assets/` y `scripts/` de un paquete; verificar con un caso nuevo en su test
- [x] 10.2 CI: dejar de saltarse `openspec/**` salvo el archivo, porque `check:dev` sí lo lee; verificar con sus dos tests actualizados
- [x] 10.3 Artefacto: incluir `packages/react/src/app-icon` y `scripts/artifact/src/content.ts` en la detección de assets cambiados y corregir su README; verificado leyendo la lista de rutas, sin test
- [x] 10.4 Tokens: corregir el nombre del fichero de Bricolage en `tokens.json`, fallar en el build si una fuente declarada no se publica y quitar el rodeo del generador del artefacto; verificar con un test del paquete
- [x] 10.5 Playwright: una sola versión del runner y de su núcleo, sin la sobrescritura; verificar que los e2e pasan en los tres navegadores
- [x] 10.6 Test de `releasePlan` (orden, versión `0.0.0` y paquete desconocido) dentro de `check:ci`; verificar que corre y pasa
- [x] 10.7 Borrar duplicados y restos: `expand`, `isDay`, `pascalCase`, el script `ci` de la raíz y la línea `New tag:`; verificar que `check:dev`, `check:ci` y el build pasan

## 11. Integración

- [x] 11.1 Pasar lint, typecheck, tests, `check:dev`, `check:ci`, `check:audit`, build y los e2e de la web, del artefacto y de los ejemplos; verificar que todo queda en verde
- [ ] 11.2 Mirar la web entera en claro, oscuro y 390 px, con y sin movimiento reducido; verificar contra la maqueta aprobada y las especificaciones. Pendiente: ver 5.3
- [x] 11.3 Añadir los changesets que falten y abrir la PR con la lista de normas arregladas, lo que la auditoría deja fuera y por qué; verificar que el CI de la PR pasa

## Workflow follow-up

- Fusionar la PR solo con permiso, y después la PR de versión.
- Actualizar el artefacto «Jotis.me» con lo generado, con permiso.
- Archivar `add-figma-design-rules` y este cambio.

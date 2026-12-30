## 1. Publicación y comprobaciones (PR 1)

- [x] 1.1 `version-pr.ts` acepta `.changeset/pre/*.md`, con su test
- [x] 1.2 `release.yml` no cuenta los changesets ya aplicados del modo pre, con su test
- [x] 1.3 `release.ts` publica una versión con sufijo con su etiqueta, con su test
- [x] 1.4 Límite de peso para `/changelog/<mayor>.x/`
- [x] 1.5 `standards.ts` acepta una norma retirada en una versión con sufijo
- [x] 1.6 Ensayo en una copia del repo en modo pre: PR de versión, empaquetado y `npm publish --dry-run`
- [x] 1.7 Capturas de la página entera y tope de píxeles, también en el artefacto; recapturar las cortadas y mirarlas
- [x] 1.8 `check-dev.ts` busca `--provenance` solo donde se publica, y `check-changesets.ts` ve un archivo que sale de un paquete

## 2. Fallos (PR 2)

- [x] 2.1 `NumberInput`: la app recibe el mismo número que se ve, siempre dentro de `min` y `max`
- [x] 2.2 `TreeView` con casillas: Escape no desmarca
- [x] 2.3 `Select` con búsqueda: Enter salta las opciones desactivadas; `autoComplete` llega al campo
- [x] 2.4 `MultiSelect`: conserva lo elegido que no está en la lista, «Elegir todo» solo con lo que se ve, `form`, `aria-label` y opciones desactivadas
- [x] 2.5 `ColorPicker`: un campo sin cifras no cambia el color, «Añadir» sale con la lista vacía
- [x] 2.6 `Notification` y chat seleccionable: la pausa se quita si desaparece lo que tenía el foco (D5)
- [x] 2.7 `CalendarView`: la hora avanza sin error de hidratación (D6), los eventos fuera de `hours` no se pintan y los eventos se agrupan una vez por día
- [x] 2.8 `StreamGoal`: el tanto por ciento exacto
- [x] 2.9 `ChatBox` de solo lectura: pinta como mucho los 100 últimos
- [x] 2.10 `Terminal typing`: avanza aunque la página se repinte
- [x] 2.11 Fotos y carátulas: una que falló se vuelve a intentar al volver a ella
- [x] 2.12 `TextEditor`: aplicar dos veces la misma letra o tamaño
- [x] 2.13 `VideoPlayer`: estado limpio al cambiar de vídeo, y activar el sonido desde volumen cero
- [x] 2.14 `Carousel`: soltar fuera corta el arrastre
- [x] 2.15 `CodeSnippet`: siempre hay una pestaña elegida; Inicio y Fin
- [x] 2.16 `Table`: ordenar y elegir sin repetir trabajo
- [x] 2.17 `CommandMenu` y `TagInput`: el Enter de una composición de teclado no ejecuta ni añade
- [x] 2.18 `FieldGroup required`: se anuncia
- [x] 2.19 `FilterBar`: todos sus textos en `labels`, y una sola lista de filtros activos
- [x] 2.20 Menores: `Pagination` con un `pageSize` fuera de la lista, `FileUpload` sin tamaño, `MetricCard` con un solo dato en `chart`
- [x] 2.21 Código que se copia: iconos en Astro y Next, tipos en las composiciones, nombres que existen y un test que lo compila todo (D7)
- [x] 2.22 Buscador: más palabras por componente, con las búsquedas que hoy fallan en un test
- [x] 2.23 Changeset

## 3. Recortes en los componentes (PR 3)

- [x] 3.0 Comparar con su lámina del Figma los siete componentes que faltan, sin contar lo que ya se cambió a propósito (D2)
- [x] 3.1 Una versión de `Message`, `SectionHeader` y `PageHeader`, probadas dentro de una fila
- [x] 3.2 Una versión de `MetricCard` e `InlineCTA`
- [x] 3.3 Una versión de `Table`, con `wrap` en las tablas de texto de la web y los ejemplos
- [x] 3.4 Una versión de `FilterBar`
- [x] 3.5 Una versión de `ColorPicker`
- [x] 3.6 Salen las props de D4, con sus fichas, ejemplos y tests
- [x] 3.7 Nombres de D3, con sus fichas, ejemplos y tests
- [x] 3.8 Borrar las muestras `*-before.json` de estos ocho, si su aspecto por defecto tiene captura
- [x] 3.9 Hoja de antes y después, en claro y oscuro, aprobada por Jotis
- [x] 3.10 Changeset con cada cambio y qué poner en su lugar

## 4. Lo que sobra (PR 4)

- [x] 4.1 Etiqueta `reference-original` y borrar `reference/`, `check-reference.ts` y su paso del CI; actualizar AGENTS.md, README, `biome.json`, `LNG-005` y el README del artefacto
- [x] 4.2 Borrar el trabajo «Capturas aprobadas» y `lighthouse-publicada.yml` con su script y su dependencia
- [x] 4.3 `react-18` y `react-dom-18` fuera de la web, y `utilityFor` fuera de `packages/tokens/scripts`
- [x] 4.4 Accesibilidad a 390 px dentro del test en claro
- [x] 4.5 El generador del artefacto borra solo lo suyo en `--out`
- [x] 4.6 El MCP responde sin sangría

## 5. Cierre

- [x] 5.1 Los arreglos del 2 llevan un test que falla sin ellos
- [x] 5.2 CI en verde en cada PR y 0.28.0 publicada

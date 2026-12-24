# Tasks

## 1. Colores y normas

- [x] 1.1 Cambiar la paleta en `seriesColors` de tokens y en la de React, y usarla también en `RadarChart` y `ActivityGauge`. Verificación: tests de tokens y de gráficas con el orden nuevo
- [x] 1.2 Actualizar `COL-007` (orden nuevo, leyenda desde dos series, cinco como mucho) y su ejemplo visual. Reescribir `STA-003` y ajustar la explicación de `CMP-012`. Verificación: `check:dev`, tests de `apps/docs` y las tres normas vistas en la web

## 2. Base común

- [x] 2.1 Escribir la escala con negativos y marcas redondas, y el `format` con función u objeto. Verificación: tests con máximo 1, todo ceros, solo negativos, -240 a 180 y 1284
- [x] 2.2 Escribir el hook que interpola números: interrumpible, inmediato con movimiento reducido y quieto al cargar. Verificación: tests con reloj falso
- [x] 2.3 Hacer la medida del ancho con alto fijo, la burbuja con varias series y los límites del ancho. Verificación: test del HTML de servidor y de la burbuja en los dos bordes
- [x] 2.4 Dar a `ChartLegend` `onToggle` y el resaltado, y añadir los textos nuevos al catálogo `es`. Verificación: tests de la leyenda con y sin `onToggle`, y de los textos con `labels` y `RegulaMessages`

## 3. Barras y líneas

- [x] 3.1 Rehacer `BarChart`: dibujo, recorrido, selección, resumen, leyenda y paso de apilada a agrupada. Verificación: tests de los escenarios de la spec y axe en claro y oscuro
- [x] 3.2 Rehacer `LineChart`: dibujo, recorrido, medir, ampliar y `marker`. Verificación: tests de los escenarios, incluidos partir de cero y medir con teclado, y axe
- [x] 3.3 Actualizar sus fichas, ejemplos y ejemplo interactivo. Verificación: páginas en claro, oscuro y 360 px, comparadas con la maqueta

## 4. Circular, anillos y radar

- [x] 4.1 Rehacer `PieChart` y `ActivityGauge` con lista de valores, centro y selección. Verificación: tests con porción a cero, del 0,1 %, un solo dato y `legend={false}` con teclado, y axe
- [x] 4.2 Rehacer `RadarChart` con recorrido, leyenda y escala por encima. Verificación: tests de teclado y de series ocultas, y axe
- [x] 4.3 Actualizar sus fichas y las de `ChartLegend` y `ChartMarker`, con sus ejemplos. Verificación: páginas en claro, oscuro y 360 px, comparadas con la maqueta

## 5. Uso real

- [x] 5.1 Añadir a la guía el ejemplo de dos gráficas conectadas. Verificación: seleccionar meses en la web cambia el reparto
- [x] 5.2 Añadir una gráfica interactiva a los ejemplos de Next.js (página de servidor) y de Astro (isla), con `format` como objeto, y el aviso de `format` perdido. Verificación: los dos construyen, y al ocultar una serie el eje sigue en euros
- [x] 5.3 Poner `interactive={false}` en las gráficas que van dentro de maquetas. Verificación: el tabulador no entra en ellas

## 6. Comprobación conjunta

- [x] 6.1 Escribir el e2e de las gráficas: ratón, toque, teclado, conexión, movimiento reducido y alto sin saltos. Verificación: pasa en Chromium, Firefox y WebKit
- [x] 6.2 Medir 365 puntos y cuatro series, y el peso de cada gráfica. Verificación: la animación no baja de 50 fotogramas por segundo en Chromium, y los dos datos quedan en la PR
- [x] 6.3 Renovar las capturas que cambien, revisadas una a una. Verificación: `visual.spec.ts`
- [x] 6.4 Escribir el changeset `minor` con los cambios que rompen y cómo adaptarse. Verificación: `bunx changeset status`
- [x] 6.5 Pasar lint, tipos, tests, `check:dev`, `check:ci`, `check:size` y la construcción completa. Verificación: todo en verde

## Workflow follow-up

- Probar en un móvil real y con un lector de pantalla con la vista previa de la PR, antes de fusionar.
- Archivar el cambio en la misma PR, y marcar allí la tarea 1.2 pendiente del archivo de `harden-ci`.
- Publicar la versión, con permiso aparte.

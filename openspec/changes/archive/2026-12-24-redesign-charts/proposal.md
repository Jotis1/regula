# Proposal

## Why

Las gráficas de Regula son dibujos: enseñan datos, pero no dejan recorrerlos, compararlos ni seleccionarlos, así que aportan poco frente a cualquier librería. Además tienen fallos de dibujo (negativos, ejes con números repetidos, texto que encoge en el móvil) y una paleta en la que la tercera serie casi no se ve en oscuro.

La maqueta que fija el aspecto y el comportamiento está aprobada: <https://claude.ai/artifact/2XaqYnWEBpjJmmVgVUsFqo> (privada).

## What Changes

- **Interactividad en las cinco gráficas**, con ratón, dedo y teclado: recorrer los datos con una burbuja que enseña todas las series, seleccionar meses o porciones, medir y ampliar un tramo en `LineChart`, y ocultar o resaltar series desde la leyenda.
- **Selección conectable**: `BarChart`, `LineChart`, `PieChart` y `ActivityGauge` avisan con `onSelect` y admiten `selected`, para que otra parte de la pantalla responda.
- **Animación de los datos** al ocultar una serie, agrupar, ampliar o recibir datos nuevos. 
- **`STA-003` reescrita**: un componente puede animarse al usarlo o cuando cambian sus datos, si no estorba, es corto y respeta el movimiento reducido. Fuera de los componentes sigue sin animarse nada por adorno.
- **BREAKING** (de aspecto): paleta de series nueva de cinco colores: marca, rosa, cielo, naranja y morado. Cambian `COL-007` y `seriesColors` de `@jotis-me/tokens`, y se aparta del Figma.
- **BREAKING** (de aspecto): barras con la pila como una sola forma, líneas sin un círculo en cada punto, circular y anillos con lista de valores, y radar con la escala por encima.
- **BREAKING**: las gráficas pasan a ser componentes de cliente. Una página de servidor de Next.js ya no puede pasarles `format` como función. `format` admite también opciones de `Intl.NumberFormat`, que sirven en todas partes.
- **BREAKING**: `height` pasa a ser el alto real en píxeles, no una proporción.
- `interactive={false}` deja la gráfica como dibujo, para maquetas y papel.
- Arreglos: negativos, ejes con números redondos y sin repetir, texto a 12 px en cualquier ancho, porciones a cero o diminutas, y tabla para lectores de pantalla en todas.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: paleta de series y requisitos nuevos de interacción, selección, escala, dibujo, formato y accesibilidad de las gráficas, y los estados comunes, que remiten a `STA-003`.
- `engineering-standards`: `STA-003` permite el movimiento dentro de los componentes, con cuatro condiciones.

## Impact

- `packages/react`: `BarChart`, `LineChart`, `PieChart`, `RadarChart`, `ActivityGauge`, `ChartLegend`, `ChartMarker`, lo común de `internal/`, los textos del catálogo `es`, los tests, los límites de peso y un changeset `minor`.
- `packages/tokens`: `seriesColors` y su test.
- `apps/docs`: fichas, ejemplos, ejemplo interactivo, capturas y las normas `COL-007`, `STA-003` y `CMP-012` (solo su explicación).
- `examples/`: una gráfica interactiva en Next.js y otra en Astro.
- Sin dependencias ni componentes públicos nuevos. `MetricCard` no cambia.

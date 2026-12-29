# Tests que miran en todas partes, y un CI que falla cuando toca

## Why

Una PR espera casi 15 minutos (mediana de 85 ejecuciones desde el 27 de diciembre). De 66 ejecuciones que fallaron a la primera en seis semanas, 35 no tenían nada que arreglar en el código: un test inestable o la máquina. En `main`, 15 de 16.

Además, 91 de unos 323 tests de componentes con navegador comprueban un caso concreto de un fallo general. «Nada se sale de su caja» está escrito nueve veces, con reglas distintas, y un componente que no esté en esas páginas puede romperse sin que nadie avise. Un prototipo que recorre los 146 componentes a cuatro anchos tardó 25 segundos y encontró cuatro iconos deformados que ningún test veía.

## What Changes

**Una batería general**
- Recorre todos los componentes y mira si algo se sale, se pisa, se deforma o salta de sitio, si un panel no cabe en una ventana baja y si el foco se pierde al cerrar.
- Los casos difíciles de hoy (nombres larguísimos, sesenta opciones, fotos rotas) pasan a ser datos que la batería recorre.
- Los tests que sustituye se borran después, uno a uno: antes se rompe a propósito lo que vigilaban y se ve que la batería lo caza.
- Se arreglan los cuatro iconos: `BadgeGroup`, `BrowserFrame`, `ExampleCard` y `MessageInput`.

**Menos rojos sin motivo**
- Un test de navegador nuevo o cambiado se repite diez veces en la PR que lo trae. De 15 inestables seguidos, 11 fallaron en sus tres primeros días.
- Una sola manera de pulsar en los tests, que espera a que la página responda.
- La versión de Turbo sale de un solo sitio: era la causa de cinco rojos de Dependabot.
- La auditoría de dependencias se pasa en una PR solo si las cambia. En `main` y una vez al día, siempre.

**Menos espera**
- Seis trabajos de navegador en vez de tres: de 14,6 a unos 9,5 minutos, calculado.
- En una PR, Firefox y WebKit pasan enteros si cambian los componentes, los tokens o los propios tests. Si no, pasa una muestra. En `main`, siempre todo.

**La norma**
- `TST-001` añade que, si el fallo puede pasar en otro componente, el test va en la batería y lo que se añade es el caso.

## Capabilities

### Modified Capabilities

- `engineering-standards`: `TST-001` y cómo se prueba lo que vale para todos.

## Impact

- `apps/docs/e2e`, `.github/workflows` y cuatro componentes de `packages/react`, con su changeset.
- Se corrigen fallos, no se cambia ninguna API.

## Fuera de este cambio

- Quitar `failOnFlakyTests` o subir los reintentos: escondería el problema.
- Los 373 tests de unidad que miran clases de CSS. No alargan la espera; se cambian al tocar cada archivo.
- Pasar los navegadores a Linux: la letra se pinta distinta y hay que medirlo aparte.

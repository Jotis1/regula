# Normas que recomiendan, y fuera las recetas por tipo de página

## Why

Un agente hizo jotis.me siguiendo las normas al pie de la letra y le salió una página sosa: leyó los consejos como prohibiciones, y ante la duda quitó. Detrás hay dos errores de Regula:

- **Muchas normas prohíben algo solo porque suele quedar mal.** Deja sin salida a quien tiene un buen motivo.
- **Las recetas por tipo de página llevan a que todas salgan iguales.** Nacieron de un malentendido: Jotis pidió normas escritas como una receta, no una receta para cada página. Quiere que todas las webs compartan normas y que cada una salga distinta (2027-01-01).

## What Changes

- **Una norma recomienda antes que prohibir.** Solo es obligatorio lo que deja a alguien fuera, abre un agujero, pierde datos o confunde la marca de la suite. Lo demás dice qué recomendamos, por qué, y qué cuidar si se hace otra cosa. Cambian dieciocho normas de diseño.
- **La web y el MCP las distinguen**: «Obligatoria» y «Recomendación», en vez de «Debe» y «Debería».
- **Se quita la sección de recetas**, de la web y del MCP. Sus direcciones llevan a las normas de composición.
- **El código que traían pasa a la ficha de su componente**: salir de un formulario sin perder lo escrito, ordenar una tabla con páginas, abrir un evento del calendario, mover una tarjeta y moderar un chat.
- **Recomendación nueva, `CPS-016`**: cuando una página presente algo, que cada parte lo enseñe y no solo lo cuente.
- **Color y letra propios** en una web con marca propia, aunque no sea de un cliente (`COL-009` y `TYP-001`).
- **Más sitio para el carácter**: el titular de una portada puede salirse de la escala (`TYP-003`), una foto o un fondo pueden llegar al borde (`LAY-003`), dar carácter es un motivo para quedarse (`CPS-007`) y un directo puede llevar los colores de su canal (`CMP-013`).
- **`SectionHeader`** gana el tamaño `lg`.

## Capabilities

### Modified Capabilities

- `engineering-standards`: cómo se escribe una norma, `CPS-016`, `COL-009`, `AGT-013` y las dieciocho de la tabla del diseño.
- `docs-site`: sin recetas, y su código en las fichas.
- `mcp-server`: lo que se lee antes de componer una pantalla son las normas de composición.
- `component-library`: tamaño `lg` de `SectionHeader`.

## Impact

- `apps/docs`, el MCP, el aviso de `.claude/hooks` y `openspec/config.yaml`, en los dos idiomas.
- **Quien llame a `get_guide` con una receta** deja de encontrarla: la respuesta le dice dónde está ahora. Se apunta en el contrato del MCP.
- `@jotis-me/react`: solo el tamaño nuevo.

## Out of scope

- **Las normas de código, seguridad y proceso.** Casi todas las comprueba el CI.
- **Plantillas o páginas de ejemplo** en lugar de las recetas: volverían a marcar el camino.
- **Cómo montar el overlay de OBS.** Vendrá con Scaena.
- **Cambiar jotis.me.**

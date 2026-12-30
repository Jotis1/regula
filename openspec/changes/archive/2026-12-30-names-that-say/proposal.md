# Nombres que dicen lo que son

## Why

El aspecto de un componente se pide con cinco nombres distintos: «flotante o a todo el ancho» es `variant` en `Alert`, `layout` en `Banner` y `type` en `Testimonial`. Hay valores como `large-07` que no dicen nada a quien elige sin ver el dibujo, y una IA elige siempre así. Desde la beta, cambiar un nombre obliga a depreciar el viejo y a mantenerlo. Hoy sale gratis.

## What Changes

- **BREAKING** `variant` es el aspecto y `type`, qué cosa es. 22 componentes pasan de `type` a `variant`, 2 al revés, y 7 dejan `layout`, `theme`, `appearance` o `display` por `variant`.
- **BREAKING** Ningún valor es un número de catálogo: `Footer`, `BlogPostCard`, `JobPostCard` y `ScreenMockup` dicen lo que llevan. `Footer` pierde un tipo repetido.
- **BREAKING** Los textos que trae un componente se cambian solo con `labels`. Se van las props sueltas como `closeLabel`.
- **BREAKING** Lo mismo se llama igual en todas partes: `value` y `onChange` en `Dropdown`, `format` en los números, `motion` en las entradas y salidas del directo y otros sueltos.
- Cada valor de `variant` y de `type` lleva una línea que dice qué es y cuándo elegirlo. Se lee en el editor, en la web y en el MCP.
- Arreglo: al copiar desde un `Input`, el aviso «Copiado» sale encima del campo y no de su etiqueta.
- Dos normas nuevas: `NAM-004`, una opción se llama por lo que es, nunca por un número de catálogo; y `NAM-005`, lo mismo se llama igual en todos los componentes, con la lista de nombres.
- Los tests paran un nombre descartado y avisan de cada nombre nuevo, para que no vuelva a pasar.

## Capabilities

### Modified Capabilities

- `component-library` y `engineering-standards`.

## Impact

- `@jotis-me/react`, con sus tests, ejemplos, fichas, recetas y controles de la web. Sube la menor: es una 0.x.
- El aspecto no cambia, salvo el pie que se quita: las capturas aprobadas tienen que salir iguales.
- Quien actualice ve un error de tipos en cada nombre viejo, y el changeset trae la tabla de cambios, que el MCP da con `list_changes`.

## Out of scope

- Las descripciones en español e inglés: van en otra propuesta, después de esta, para no traducir nombres que cambian. Las líneas que se escriban aquí van en inglés, como pide `LNG-001`.
- Nombres de componentes. No he encontrado ninguno que confunda lo bastante para cambiarlo.
- Alias de los nombres viejos: antes de la beta no hacen falta.
- Cambios de aspecto.

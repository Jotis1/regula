# Lo que enseñó la app de reservas

## Why

Un agente que solo conocía Regula por el MCP hizo la web de reservas de un restaurante. No se inventó ninguna prop, pero encontró seis fallos y cuatro cosas que faltan. La peor: a un `RadioGroup` sin nada elegido no se llega con el teclado. Y lo más básico de una app de reservas, cerrar días y marcar horas como completas, lo tuvo que hacer a mano.

## What Changes

Fallos:

- `RadioGroup`: con un `value` que no es de ninguna opción, como `""`, se llega con el tabulador igual que sin `value`.
- `RadioGroup`: con `error` se ve cuáles son las opciones con error, también con `error={true}` y en tarjetas.
- `FilterBar`: prop nueva `searchValue`, para poner o vaciar la búsqueda desde la app. En estrecho, la búsqueda llena el ancho.
- `Autocomplete`: con `error` lleva el icono de alerta, como `Input`.
- `Footer`: sus márgenes cambian al mismo ancho que los de `Container`.
- `FieldGroup`: la pista va debajo del título, no del último campo.

Lo que falta:

- `DatePicker`: prop nueva `unavailable`, para los días que no se pueden elegir. `times` admite horas desactivadas con una nota («Completa») y puede depender del día.
- MCP: herramienta nueva `get_guide`, con las guías de la web. `search` las encuentra, y las instrucciones dicen por dónde se empieza a instalar.
- Ficha de `Table`, en la web y en el MCP: qué forma tiene el dato de cada `type` de celda.
- Norma `BRA-001`: en la web de un cliente, la cabecera lleva el nombre del cliente y no «jotis.me».
- Norma `TYP-001`: una app hecha para un cliente puede cambiar las tres familias de letra. La guía de tipografía dice cómo.

## Capabilities

### Modified Capabilities

- `component-library`: `RadioGroup`, `FilterBar`, `Autocomplete`, `Footer`, `FieldGroup` y `DatePicker`.
- `mcp-server`: `get_guide` y la búsqueda de guías.
- `docs-site`: los tipos de celda en la ficha de `Table`, y la guía de instalación completa.
- `engineering-standards`: la cabecera y la letra de la web de un cliente.
- `design-tokens`: una app puede cambiar las tres familias.

## Impact

- `@jotis-me/react`: changeset `minor`. No se quita ninguna prop.
- Cambia lo que se ve sin tocar la app: la pista de `FieldGroup` pasa arriba, `Footer` tiene 16 px a los lados en vez de 32 entre 768 y 1023 px, `Autocomplete` y `RadioGroup` con error se marcan más.
- Contrato del MCP: 0.10.0, por la herramienta nueva.

## Fuera de este cambio

- Una cabecera de portada con foto, una tarjeta genérica y esconder columnas de `Table` en el móvil. Solo las ha pedido una app: se mira si se repiten en las siguientes.
- Días no disponibles en `CalendarView`, que enseña eventos y no elige fechas.
- Normas sobre qué destacar en una pantalla: van en su propio cambio, si la prueba a ciegas dice que ayudan.

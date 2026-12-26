# Proposal

## Why

Las normas de diseño dicen qué piezas usar, pero no cómo rematarlas. Faltan las que arreglan una pantalla que «se ve rara sin saber por qué»: esquinas que no encajan, cifras que bailan o una palabra sola en la última línea. Antes de la beta conviene también cerrar tres pendientes pequeños.

## What Changes

**Siete normas de acabado, todas con nivel DEBERÍA**

- `LAY-006`: el radio de fuera es el de dentro más el padding, cuando están pegados.
- `LAY-007`: hay más espacio fuera de un grupo que dentro.
- `LAY-008`: entre dos zonas, un solo separador: espacio, fondo o borde.
- `ICN-007`: un icono se centra a ojo, no solo con números.
- `TYP-005`: las cifras de un dato ocupan todas lo mismo y la cabecera se alinea con su columna.
- `TYP-006`: un titular no deja una palabra sola en la última línea.
- `COL-010`: una foto lleva un borde muy fino.

**Componentes**

- Se ponen al día los que no cumplan `LAY-006`, `ICN-007`, `TYP-005`, `TYP-006` y `COL-010`, con el antes y el después a la vista antes de fusionar.
- **BREAKING** `MultiSelect` y `TagInput` envían un campo por cada valor, como un `<select multiple>`, en vez de uno con los valores separados por comas. Hoy un valor que lleva una coma llega partido en dos. En el servidor, `formData.get("x").split(",")` pasa a `formData.getAll("x")`.

**Repo**

- La prueba de movimiento de las casillas usa la duración real de esa animación, y deja de fallar en una máquina lenta.
- Se borran las ramas cuyo trabajo ya está en `main`, en local y en GitHub.

Fuera de este cambio: bajar lo que rodea a algo para destacarlo, porque llevaría a usar tokens para lo que no son. Tampoco el resto de pendientes de la beta.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `engineering-standards`: las siete normas nuevas.
- `component-library`: cómo se envían `MultiSelect` y `TagInput`, y el acabado de los componentes.

## Impact

- `apps/docs/src/content/standards/` (`layout`, `iconography`, `typography`, `color`) y sus ejemplos visuales.
- `packages/react`: versión menor, por el cambio en los formularios. Cambia el aspecto de algunos componentes, y con él algunas capturas aprobadas.
- Las apps que leen en el servidor un `MultiSelect` o un `TagInput` con `name` tienen que pasar a `getAll`.

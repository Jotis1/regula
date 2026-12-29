# Ejemplos interactivos que enseñan de verdad

## Why

Los controles de cada ejemplo salen solos de las props del componente, y los atajos, de los tipos del Figma. Nadie ha decidido cuáles ayudan. Medido en los 145 ejemplos:

- 273 de los 431 atajos solo cambian un selector o un interruptor que ya está al lado. En 45 componentes, todos son así. Solo 97 juntan dos o más props, repartidos en 33 componentes.
- 29 componentes enseñan `aria-label`, que no cambia nada a la vista. Hay más textos así, como el nombre del botón de cerrar.
- Faltan controles importantes: `SidebarNav` no deja cambiar sus apartados, `HeaderNav` no enseña su buscador ni sus acciones, `Footer` no deja cambiar sus columnas y `Button` no tiene `disabled`.
- En una pantalla de 1440 px, el lienzo mide 438. `HeaderNav` necesita 1024 para su versión de escritorio, así que nunca se ve: al elegir «Con tarjeta destacada», el ejemplo no cambia.
- A 390 px, doce componentes no caben en el alto del lienzo, y `ChannelBanner` no cabe en su ancho en ningún tamaño.

## What Changes

**Controles**
- Se quitan los que no cambian nada a la vista: nombres para lectores de pantalla, textos alternativos, nivel de encabezado y modo de carga. Siguen en la tabla de props.
- Se añaden los que faltan y se notan: contenido, estados y piezas opcionales, con valores preparados.
- Los controles van ordenados por lo que más se usa, y en grupos cuando ayuda.

**Atajos**
- Un atajo queda solo si enseña un caso real que junta varias props. El resto se quita, y un componente sin ninguno no tiene desplegable.
- Dejan de generarse desde el Figma: los escribe quien prepara el ejemplo. Los tipos del Figma se siguen alcanzando con los controles.

**Lienzo**
- Los componentes de página, como `HeaderNav`, `Footer`, `Table` o `CalendarView`, tienen el lienzo a todo el ancho, con los controles debajo.
- Ahí se elige entre escritorio y móvil. El de escritorio se pinta a su ancho real y se encoge para caber.
- «Ampliar» abre cualquier ejemplo a toda la ventana, con sus controles y una animación corta.
- Cuando el componente se ve encogido, un aviso dice a qué porcentaje está y ofrece ampliarlo, para que nadie crea que es así de pequeño.
- Lo que se abre, como un menú, se ve entero.

## Capabilities

### Modified Capabilities

- `docs-site`: qué controles y atajos tiene un ejemplo interactivo, y cómo se ve un componente ancho.

## Impact

- Solo `apps/docs`: el ejemplo interactivo y los datos de los 145 componentes. El paquete no cambia y no hay changeset.
- Se borran `atajos.ts`, de unas 3000 líneas, y el script que lo genera.

## Fuera de este cambio

- Editar listas elemento a elemento. Se eligen valores preparados.
- Guardar un ejemplo en la dirección para compartirlo.
- Fallos de los propios componentes que aparezcan al repasar: se apuntan y van en otro cambio.

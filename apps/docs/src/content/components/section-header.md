---

name: SectionHeader
description: "Cabecera de una sección dentro de una página: título, descripción, acciones y línea."
interactive: false
---

**Pestañas, búsqueda y botones.** Los tipos del Figma (`Section header`, `1214:38`), como huecos para componentes del paquete: `tabs` (unas `Tabs` `button-border` bajo el título), `search` (un `Input` con la lupa, a la derecha), `actions` (botones o un `ButtonGroup`, a la derecha) y `menu` (los tres puntos, el último). En estrecho, el menú sube junto al título y la búsqueda y los botones pasan debajo, a todo el ancho. Título `text-lg-semibold` (`text-md` en `sm`), descripción `text-sm` en `text-tertiary`.

**Uso.** Páginas de ajustes y formularios largos: una cabecera por grupo de campos.

**En una portada.** Con `size="lg"`, el título va en Bricolage, en `display-sm` (`display-xs` si hay poco ancho), y la descripción en `text-lg`. Pon `divider={false}`: entre las secciones de una portada ya separa el espacio.

**Poco ancho.** Si el título y las acciones no caben en una fila, las acciones bajan a la suya.

**Detalles.** Funciona sin JavaScript. El título es un `<h2>`, por debajo del `<h1>` de `PageHeader`. En una sección dentro de otra, `headingLevel={3}` cambia la etiqueta sin cambiar el aspecto.

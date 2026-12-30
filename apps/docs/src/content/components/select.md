---

name: Select
description: "Desplegable con el aspecto de `Input` y una lista bajo el campo, con apoyo, icono, avatar o punto por opción, para elegir una de una lista corta."
interactive: true
astroNote: "Abrir la lista y elegir necesitan JavaScript: úsalo en una isla con `client:load`. `onChange` es una función, así que envuélvelo en un `.tsx`."
---

**Cuándo usarlo.** Elegir una opción de una lista corta y conocida (hasta ~12): categoría, responsable, estado. Para varias opciones o con búsqueda, `MultiSelect`.

**Avatar con iniciales.** Los lectores de pantalla leen las iniciales antes del nombre de la opción: mejor una foto.

**Llevar el foco.** `ref` llega al botón del campo o, con `searchable`, al cuadro de texto: `ref.current.focus()` sirve para ir al primer campo con error.

**Cambia `onChange`.** Antes recibía el evento del `<select>` nativo; ahora recibe el valor elegido (`onChange={(valor) => …}`). Quien leía `event.target.value` debe pasar a leer el argumento.

**Comportamiento.** El campo es un botón con el marco de `Input`: enseña la opción elegida con su icono, avatar o punto y su apoyo en `text-tertiary`, y un chevron a la derecha. Sin `placeholder` parte con la primera opción elegida. Al abrirlo sale la lista bajo el campo, del ancho del campo, con `radius-xl`, `shadow-lg` y filo `border-secondary_alt`; la opción bajo el ratón o el teclado va en `bg-primary_hover`, la elegida lleva un check de 20px en `fg-brand-primary`, y si hay más opciones de las que caben, la lista se desplaza. Ya no es el menú nativo del sistema: se pierde el selector del móvil y se gana el mismo menú en todos los navegadores. El valor viaja en el formulario con `name` (React Aria pinta un `<select>` oculto).

**Teclado.** Enter, Espacio o flecha abajo abren la lista; las flechas recorren las opciones, escribir una letra salta a la que empieza por ella, Enter elige y cierra devolviendo el foco al campo, y Escape cierra sin cambiar nada.

**Estados.** Los del marco de `Input`; abierto o con foco, borde de 2px `border-brand` (`border-error` con error), sin anillo exterior. Deshabilitado al 50%. Una opción `disabled` se ve al 50% y no se puede elegir.

**Con búsqueda.** Con `searchable` el campo es un cuadro de texto (un combobox de React Aria) con la lupa delante, `placeholder` «Buscar» por defecto y el chevron detrás: al escribir, la lista solo enseña las opciones cuyo texto contiene lo escrito, sin distinguir mayúsculas ni acentos, y la primera queda marcada, así que Enter la elige. Las flechas recorren las que quedan, Escape cierra la lista y, al salir del campo, vuelve el texto de la opción elegida. Sin coincidencias sale `labels.noResults` («Sin resultados»). El texto del campo es el de la opción (`textValue`, o su etiqueta si es texto): el icono, el avatar o el punto solo salen en la lista. No admite `defaultOpen`.

**Varias a la vez.** Es [`MultiSelect`](/components/multi-select/): con `variant="tags"` enseña cada elegida como etiqueta dentro del campo.

**Dentro de `Input`.** `leadingSelect` y `trailingSelect` usan esta misma lista, sin marco propio.

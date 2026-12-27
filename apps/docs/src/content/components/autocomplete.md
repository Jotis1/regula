---

name: Autocomplete
description: "Campo de texto que sugiere mientras se escribe y admite cualquier valor."
interactive: true
astroNote: "Úsalo en un `.tsx` con `client:load`: sin JavaScript no hay sugerencias."
---

**Props.** Las de los campos (`label`, `required`, `hint`, `error`, `labelAside`, `size`, `icon`, `placeholder`, `name`, `disabled`), más `options` (textos u opciones como las de `Select`), `value` / `defaultValue`, `onChange(texto)`, `onSelect(opción)`, `type` (`text` por defecto - `email`), `domains`, `filter`, `loading` y `labels` ({`didYouMean`}).

**Cuándo.** Cuando hay respuestas probables pero no se conocen todas: una ciudad, un comercio, un correo. Si solo valen las de la lista, `Select` con `searchable`; para elegir varias, `MultiSelect`.

**Llevar el foco.** `ref` llega al campo de texto: `ref.current.focus()` sirve para ir al primer campo con error.

**Correo.** Con `type="email"` completa el dominio tras la arroba: «arthur@gm» ofrece «arthur@gmail.com». Al salir del campo, si el dominio se parece mucho a uno conocido, pregunta debajo: «¿Querías decir arthur@gmail.com?». `domains` cambia los que sugiere, por ejemplo para poner primero el de tu empresa: `domains={["jotis.me", "gmail.com"]}`.

**Nunca cambia lo escrito.** La pregunta no es un error: no va en rojo ni impide enviar, porque ese dominio puede ser de verdad el de alguien ([CMP-016](/standards/components/#cmp-016)). Tampoco comprueba que el correo exista.

**Con un servidor.** Cambia `options` en `onChange`, pon `loading` mientras llegan y `filter={false}` para que se vean todas las que devuelve. El campo no pide nada por su cuenta.

**Teclado.** Las flechas recorren las sugerencias, Intro elige y Escape cierra la lista. La búsqueda no distingue mayúsculas ni tildes.

---

name: ToastProvider
description: "Cola de avisos de la app: las Notification que se lanzan con useToast, apiladas abajo a la derecha."
interactive: true
astroNote: "Necesita JavaScript: envuelve la parte interactiva de la página en una isla con `client:load`, y lanza los avisos desde componentes de esa misma isla."
---

**El hook.** `useToast()` devuelve `show(props)`, que recibe las props de `Notification`, añade el aviso y devuelve su id, `update(id, props)`, que cambia solo lo que recibe de un aviso en pantalla, y `dismiss(id)`, que lo quita.

**Cuándo.** Para avisar del resultado de una acción del usuario: «Guardado», «No se pudo enviar», «Exportación lista». Para lo que el usuario tiene que leer antes de seguir, una `Alert` en la página. Para avisar de que se ha copiado algo, `CopyTooltip`.

**Cómo se usa.** Un solo `ToastProvider`, en la raíz de la app (en Next, en el layout, dentro de un componente cliente). Desde cualquier componente de dentro: `const { show } = useToast()` y `show({ title: "Guardado", color: "success" })`. Cada aviso es una `Notification`: se cierra solo a los 6 s, o a los 10 s si tiene `actions`, el tiempo se para con el ratón encima o el foco dentro, y su botón de cerrar lo quita de la cola y llama también a su `onClose`.

**Deshacer.** Pon el botón en `actions` y quita el aviso con `dismiss(id)` al pulsarlo. «Deshacer» se va con el aviso, así que no puede ser la única forma de recuperar algo importante ([CMP-007](/standards/components/#cmp-007)). Si el aviso no se puede perder, `autoClose: false`.

**Con progreso.** Lanza el aviso con `progress`, avanza con `update(id, { progress: 60 })` y termina con `update(id, { title: "Subido", progress: 100 })`. Mientras no llega a 100 no se cierra solo, y cada cambio empieza su tiempo de nuevo. Si la persona ya lo ha cerrado, `update` no hace nada.

**Visual.** Región fija abajo a la derecha, a 16px de los bordes, con los avisos apilados a 12px y el más nuevo abajo. En pantallas estrechas ocupa el ancho menos 16px a cada lado. Como mucho caben cinco: al llegar el sexto, se va el más antiguo. Si no caben en la ventana, la pila se desplaza, con el más nuevo a la vista.

**Accesibilidad.** La región es un `section` con nombre («Avisos»), que los lectores de pantalla ofrecen como punto de referencia. Cada aviso es una `Notification`, que se anuncia sola sin mover el foco. Lo que no deja pasar la región son los clics: la página de debajo sigue respondiendo. Al cerrar un aviso con el teclado, el foco pasa al siguiente o vuelve a donde estaba.

**Sobre un modal.** Los avisos salen por encima de `Modal` y `Slideout`, y cerrarlos no cierra la capa. Si van a tapar sus botones, suben hasta quedar justo encima. Con el tabulador no se sale del modal, así que con el teclado se llega a ellos al cerrarlo.

**Detalles.** `useToast` fuera del proveedor lanza un error que lo dice. Con dos proveedores anidados, cada uno tiene su región y `useToast` usa el más cercano: no hace falta, basta uno.

**Movimiento.** Un aviso entra y sale plegándose, y los demás se recolocan en 260 ms. Uno que se está yendo ya no cuenta para el máximo de cinco.

---

name: Modal
description: "Diálogo sobre la página para confirmar o completar una tarea corta sin salir de ella."
interactive: true
astroNote: "`onClose` es una función y abrirlo necesita estado: envuélvelo en un `.tsx` con el botón que lo abre y úsalo con `client:load`."
---

**Props.** `title`, `description`, `icon` (+ `color`, `iconVariant`), `actions` (normalmente `Button` secundario + primario), `children` (formulario), `onClose`, `closeLabel` («Cerrar»), `layout` (`stacked` - `horizontal`), `destructive`, `width`, `contained` (posiciona dentro del padre, para demos), `align` (`left` - `center`: cabecera centrada en apilado), `media` (foto, carrusel o vídeo encima de la cabecera), `footerStart` (a la izquierda del pie: «No volver a mostrar», «¿Necesitas ayuda?») y `dividers` (rayas bajo la cabecera y sobre el pie).

**Visual.** Ancho `width-sm` (480px), `radius-2xl`, `shadow-xl`, padding `spacing-3xl`. Fondo de página `bg-overlay` al 70% con `backdrop-blur-lg`. En apilado los botones ocupan el ancho a partes iguales; en horizontal se alinean a la derecha.

**Composiciones.** Los 51 tipos del Figma (`4057:415205`), montados con componentes de Regula y con su código, están en su página de composiciones.

**Reglas.** Un modal, una decisión. El botón de confirmar repite el verbo del título ("Eliminar", no "Aceptar").

**Cuando no cabe.** Nunca es más alto que la ventana: la cabecera, la X y los botones se quedan a la vista y se desplaza `children`. En una ventana muy baja, como un móvil tumbado, se desplaza todo. Si los botones no caben en una fila, van uno por línea, con el último arriba.

**Una acción principal por modal.** Solo un `Button` primario en `actions`: el que confirma la decisión del título. Es la norma [CMP-001](/standards/components/#cmp-001). El resto, secundarios (Cancelar) o `link`. Si un modal necesita dos acciones principales, son dos decisiones y van en dos pasos.

**Accesibilidad.** Sobre la página, el foco entra en el modal y no sale de él con Tab; Escape, la X o un clic fuera lo cierran y el foco vuelve al botón que lo abrió. La página de debajo no se desplaza. El diálogo se llama como su título y se describe con `description`.

**Sin `onClose`.** No hay X y ni Escape ni el clic fuera lo cierran: úsalo solo cuando el usuario tenga que decidir sí o sí.

**Detalles.** `open` vale `true` por defecto; con `open={false}` se cierra. `destructive` pone el icono en `error`; el botón rojo lo pones tú en `actions`. `contained` lo pinta dentro de su contenedor (con posición relativa) sin atrapar el foco, como en esta página.

**Cuándo.** Solo para una decisión o una tarea corta ([CMP-009](/standards/components/#cmp-009)).

**Movimiento.** Entra en 260 ms y sale en 160 ms. Para que se vea la salida, déjalo montado y cambia `open`: con `{abierto && <Modal open />}` desaparece de golpe. Desde que empieza a cerrarse, la página se puede usar, el foco vuelve a quien lo abrió y se sigue viendo su último contenido. Con `contained` no se anima.

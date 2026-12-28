---

name: Popover
description: "Panel con contenido libre que se abre al pulsar un botón."
interactive: true
astroNote: "El botón y el panel van juntos en un `.tsx`, con `client:load`."
---

**Cuándo.** Para algo corto que no merece tapar la página: un formulario de uno o dos campos, unas opciones, una explicación con un enlace. Una lista de acciones va en `Dropdown`; una frase que explica un control, en `Tooltip`; más datos de un enlace, en `HoverCard`; una decisión que hay que tomar antes de seguir, en `Modal`.

**No.** No abras un panel desde otro panel, ni metas un formulario largo: para eso está `Slideout`.

**Comportamiento.** Se abre al pulsar el botón y el foco pasa dentro. Escape o pulsar fuera lo cierran, y el foco vuelve al botón. Si no cabe en su lado, sale por el contrario, y nunca es más ancho que la ventana.

**El disparador.** Tiene que pasar `ref` y props al DOM, como `Button`. Para cerrarlo desde dentro, al enviar el formulario, por ejemplo, controla `open`.

**Movimiento.** Sale del botón y vuelve hacia él en 160 ms.

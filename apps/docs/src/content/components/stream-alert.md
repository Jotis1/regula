---

name: StreamAlert
description: "Alerta de un evento de Twitch o YouTube: una píldora, una tarjeta o una grande, según lo que pasa."
interactive: false
---

**Props.** `type` (18 tipos, abajo), `size` (`sm`, `md`, `lg`), `platform` (`twitch` o `youtube`), `user` (obligatorio), `amount`, `currency` (`EUR` por defecto), `months`, `tier`, `reward` (la recompensa de un canje), `message`, `detail` (sustituye al texto por defecto), `label`, `icon`, `state` (`enter` o `exit`).

**Cuándo usarla.** En OBS, como fuente de navegador con fondo transparente, de una en una y en cola. El icono va en `bg-brand-solid` para todos los tipos: el tipo lo dicen la etiqueta y el icono, no el color. Los textos por defecto llevan la voz de la suite; si el evento merece algo mejor, pásalo en `detail`.

**Tipos.** De Twitch: `follow`, `sub`, `resub`, `gift`, `raid`, `bits`, `redemption`, `streak`, `charity` y `hype`. De YouTube: `subscriber`, `member`, `milestone`, `memberGift`, `superChat`, `superSticker` y `jewels`. De cualquiera: `donation`.

**Tamaño.** Sin `size` lo decide el evento, para que un raid no pese lo mismo que un seguidor. `sm` es una píldora de una línea: seguidor, suscriptor de YouTube, canje y racha, si no traen mensaje. `lg` mide 640 px, con la cifra como lo más grande: raid, tren del hype, 10 regalos o más, 1.000 bits o más y 50 euros o más. Lo demás es `md`, de 480 px. Los 50 solo cuentan en euros: con otra moneda, fija `size` si quieres la grande. Si pones `size="sm"` a mano, el mensaje no se ve.

**Varias plataformas.** Con `platform` sale su logo en blanco. Si emites en una sola, no lo pongas.

**Movimiento.** `state="enter"` entra con fundido y 8px de subida en 250 ms, y la cifra cuenta desde cero a la vez; `state="exit"` sale en 200 ms. Con `prefers-reduced-motion` solo hay fundido, y la cifra sale ya puesta.

**Evita.** Más de una alerta a la vez. Un color por tipo de evento. Signos de exclamación, salvo que el evento sea realmente bueno. Mensajes de espectadores sin moderar: `message` se pinta tal cual.

**Entrada sin JavaScript.** La entrada sale del CSS (`@starting-style`) y se ve al montar la tarjeta: para enseñar la siguiente alerta de la cola, móntala con otra `key`. La salida es una transición al pasar `state` a `exit`; quita la tarjeta pasados 200 ms. La cola es cosa de la app del overlay, no del componente.

**Diferencias con la guía.** `message` es texto (`string`) y no un nodo: llega del público y el tipo ya impide pasarle marcado.

**Ampliaciones sobre la guía.** Los tres tamaños, la plataforma, la moneda y los tipos que no son los siete de la guía. `reward`, la recompensa de un canje, es texto plano.

**Accesibilidad.** Es una región de estado (`role="status"`, `aria-live="polite"`): un lector de pantalla anuncia cada alerta nueva, con la cifra final desde el principio.

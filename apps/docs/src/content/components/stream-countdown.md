---

name: StreamCountdown
description: "Cuenta atrás en formato mm:ss (h:mm:ss si pasa de una hora), con etiqueta opcional debajo."
interactive: true
---

**Cuándo usarla.** Dentro de `StreamScene` o suelta en un overlay. Llega a 00:00 y se queda ahí. Para hacer algo entonces, como cambiar de escena, usa `onEnd`.

**Detalle.** Las cifras van en Geist semibold con `tabular-nums`. Bricolage Grotesque tiene cifras de ancho variable y el contador temblaría cada segundo. Lleva `role="timer"` y `aria-live="off"`, para que un lector de pantalla no lea cada tic.

**Sin fondo.** Como en la guía, la cuenta no tiene fondo propio: va sobre la escena o sobre el vídeo. Sus cifras son las del tema oscuro, así que sobre un fondo claro no se leen; ponla siempre sobre algo oscuro.

**Evita.** Usarla como reloj de la hora actual. Mostrarla sin etiqueta cuando haya dos contadores en pantalla.

**En el paquete.** Es un componente de cliente: cada segundo mira el reloj, así que no se retrasa aunque la página se bloquee. Con `paused`, una cuenta de `seconds` sigue después desde donde estaba, y una de `target` salta a lo que falte de verdad. Vuelve a empezar si cambian `seconds`, `target` o `now`. `onEnd` se llama una vez en cada cuenta, también si la hora de `target` ya había pasado al abrir la página, y nunca con `now`. Con `target` y sin `now`, el servidor y el navegador pueden pintar un segundo distinto, y no se avisa de error de hidratación por eso.

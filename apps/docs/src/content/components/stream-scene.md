---

name: StreamScene
description: "Escena completa de 1920×1080 (o más ancha) para los momentos sin juego: empezando, pausa, final del directo y offline."
interactive: true
astroNote: "Sin `scale` mide su contenedor y la cuenta atrás cuenta el tiempo: por eso va con `client:load`. Con `scale` y sin cuenta atrás no necesita JavaScript y puedes quitar la directiva."
---

**Props.** `variant` (`starting`, `brb`, `ending`, `offline`), `title`, `subtitle` (`false` lo oculta), `badge`, `seconds` o `target` (cuenta atrás, solo en `starting` y `brb`), `now` (hora fija, para pruebas), `paused`, `countdownLabel`, `channel`, `next` (línea central del pie), `handle`, `aside` (el chat, al lado), `facts` (hasta tres datos abajo), `width` (ancho del lienzo lógico, 1920 por defecto; el alto es siempre 1080), `scale`, `headingLevel` (el nivel del encabezado del titular, 1 por defecto: cámbialo si la escena va dentro de una página que ya tiene su `<h1>`, como los ejemplos de esta).

**Cuándo usarla.** Como fuente de navegador a pantalla completa en OBS, una escena por variante. Sin `scale` se ajusta al ancho disponible (en OBS, a 1920, queda 1:1); con `scale` mide `width × scale`. Para pantallas que no son 16:9, `width` ensancha el lienzo: para 3440×1440, `width={2580}` con `scale={4/3}`. La rejilla y el pie llegan a los bordes y el bloque central sigue centrado y al mismo tamaño. Solo admite enteros de al menos 1920; cualquier otro valor se trata como 1920. Los textos por defecto llevan una broma seca por escena y ninguna más.

**Composición.** Fondo en `bg-primary` con rejilla de `border-secondary` desvanecida hacia los bordes, insignia de estado, titular en Bricolage Grotesque y pie con canal, próxima fecha y enlace. La cuenta atrás va en Geist con cifras tabulares, no en Bricolage, para que no baile al cambiar de segundo.

**Con el chat al lado.** `aside` ocupa 640 px a la derecha, y el título y la cuenta pasan a la izquierda, con el titular a 104px. Para el chat: `<ChatBox size="lg" width="100%" height="100%" />`. `facts` son hasta tres datos (`{ label, value }`) que sustituyen al pie de `channel`, `next` y `handle`.

**Evita.** Meter más de una información de horario en el pie. Cambiar el titular a más de 24 caracteres: a 152px, dos líneas ya ocupan media pantalla. Usar el índigo en más sitios que el punto de la insignia.

**En el paquete.** Es un componente de servidor: el texto sale en el HTML y solo el lienzo (que mide el contenedor) y la cuenta atrás son de cliente. Sin `scale`, el contenido espera a la primera medida para no verse un instante a tamaño real. El titular es un `<h1>`: la escena es una página entera.

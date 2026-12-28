---

name: StreamStatus
description: "Píldora de estado del canal: en directo, reemisión o sin directo, con espectadores, tiempo en emisión y categoría."
interactive: false
---

**Cuándo usarla.** En la cabecera del overlay o en una página propia del canal. El punto lleva el color del estado (`fg-success-secondary`, `fg-warning-secondary`, `fg-quaternary`) y siempre va con la palabra. Espectadores y tiempo solo aparecen en `live`. Si no cabe en una línea, se reparte en varias. No se usa rojo para "en directo": en el sistema el rojo es error.

**Varias plataformas.** Con `viewers={{ twitch: 842, youtube: 516 }}` sale la suma y, al lado, lo de cada una con su logo en blanco. Con una sola no hay desglose.

**Evita.** Enseñar la cifra de espectadores si no quieres exponerla: quita `viewers`.

**Ampliaciones sobre la guía.** `labels` sustituye sus textos: `live`, `rerun`, `offline` y los que solo oyen los lectores de pantalla, `viewers` ("espectadores") y `uptime` ("en emisión").

**Accesibilidad.** La palabra del estado es una región de estado: un lector de pantalla anuncia que empieza o acaba el directo, y no cada cambio de espectadores o de tiempo. Las cifras van con números tabulares, y un lector oye "1.284 espectadores" y "2:14:05 en emisión", no solo los números.

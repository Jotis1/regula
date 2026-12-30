---

name: StreamEvents
description: "Lista de los últimos eventos del canal de Twitch y YouTube, con icono, usuario, detalle y hora relativa. Los grandes destacan."
interactive: false
---

**Cuándo usarla.** En un lateral del overlay, como memoria de lo que acaba de pasar mientras las alertas ya se han ido. Los 18 tipos de evento comparten icono y etiqueta con `StreamAlert`. El detalle se genera solo (por ejemplo, "Donación - 5,00 €", "Raid entrante - 1.284", "Canje de puntos - Hidratarse"); `detail` lo sustituye, y `labels` cambia los textos de cada tipo y `locale` el formato de las cifras, igual que en `StreamAlert`. Con `animate`, solo entra la primera fila.

**Los grandes.** Los eventos que serían una alerta `lg` (un raid, 10 regalos, 1.000 bits, 50 euros) llevan fondo de marca, cada uno en su caja, para que dos seguidos no se junten.

**Varias plataformas.** Con `platform`, la fila lleva su logo en blanco.

**Evita.** Más de siete filas: es una lista de un vistazo, no un historial. Poner la hora absoluta: "hace 2 min" se entiende al instante, "21:43" obliga a calcular.

**Filas que se conservan.** Cada fila se reconoce por su `id` (ampliación sobre la guía) o, si no lo tiene, por su tipo, usuario y cifra. Al llegar un evento arriba, solo se monta y se anima esa fila; las demás no se mueven. Si es igual a otro anterior, la que entra es la nueva. `time` es texto: la app decide cuándo pasa de "ahora" a "1 min".

**Accesibilidad.** Es una lista (`<ul>`) cuyo nombre es el título.

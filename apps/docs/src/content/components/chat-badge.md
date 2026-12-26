---

name: ChatBadge
description: "Insignia cuadrada de chat: 29 de Twitch y YouTube, o la imagen que ponga el canal."
interactive: false
---

**Props.** `type` (una de las 29, en «Detalles»; `sub` por defecto), `src` (la imagen del canal, en vez de `type`), `size` (px, 20 por defecto; 18 como mínimo en chat), `title` (sustituye al texto accesible; con `src`, ponlo siempre).

**Cuándo usarla.** Delante del nombre en `ChatBox` y en cualquier lista de usuarios. Cada una tiene su icono y su nombre, así que no depende solo del color: el tono dice la familia y el icono, cuál es. Los tonos son las escalas `utility-*` en oscuro (fondo `-50`, borde `-200`, icono `-700`), la misma receta que `Badge`.

**Canal.** `broadcaster`, `verified`, `mod`, `leadMod`, `vip` y `artist`.

**Apoyo.** `sub`, `founder`, `member`, `gifter`, `giftLeader`, `bits`, `bitsLeader`, `hype` y `charity`.

**Momentos.** `predictions`, `moments` y `anniversary`.

**Plataforma.** `prime`, `turbo`, `noAudio`, `noVideo`, `bot`, `developer`, `extension`, `staff`, `admin`, `globalMod` y `ambassador`.

**De qué plataforma son.** `member` es de YouTube. `broadcaster`, `verified`, `mod`, `gifter`, `anniversary` y `bot` valen para las dos. El resto son de Twitch.

**Insignias propias.** En `ChatBox`, `badges` admite las de la lista y las tuyas mezcladas: `["mod", { src: "/12-meses.png", title: "Suscriptor de 12 meses" }]`. Una insignia que no está en la lista no se pinta, para no decir algo falso de quien escribe.

**Emotes.** El sistema no dibuja emotes: son arte del canal. Twitch los pide en 28, 56 y 112 px; las insignias de suscriptor en 18, 36 y 72 px. Prepáralos a esos tamaños y pruébalos sobre el fondo de `ChatBox`, que es el real.

**Evita.** Más de tres insignias por mensaje. Tonos nuevos sin pasar por `utility-*`.

**Diferencias con la guía.** La insignia lleva su propia raíz oscura (`dark-mode`): en la guía no la tenía y, fuera de `ChatBox` y sobre una página clara, salía con los tonos claros.

**Accesibilidad.** Es una imagen con nombre ("Moderador", "VIP"…), que también sale al pasar el ratón (`title`).

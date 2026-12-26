---
"@jotis-me/react": minor
---

**Cambio que rompe:** en `ChatBadge`, `kind` pasa a llamarse `type`, y el tipo `ChatBadgeKind`, `ChatBadgeType`. Los componentes de Stream admiten Twitch y YouTube a la vez.

- `ChatBadge`: 29 insignias, las de Twitch y las de YouTube.
- `ChatBox`: mensajes de sistema, respuestas, destacados, Super Chats y borrados; el logo de la plataforma, emotes con imagen (también los de 7TV) y tres tamaños.
- `StreamPinnedMessage`: admite emotes.
- `StreamAlert`: 18 tipos de evento, `platform`, `currency` y tres tamaños. Sin `size` lo decide el evento: un seguidor es una píldora y un raid, una tarjeta grande. Al entrar, la cifra cuenta desde cero.
- `StreamEvents`: los mismos 18 tipos, con `platform`. Los eventos grandes destacan, y dos seguidos ya no se juntan.
- `StreamGoal`: `icon` y `level`, y la cifra se mueve con la barra.
- `StreamPoll`: la barra es el fondo de cada opción, y el porcentaje se mueve con ella.
- `StreamCounter`: la cifra va hasta la nueva en vez de fundirse.
- `StreamStatus`: `viewers` admite los espectadores de cada plataforma y enseña la suma y el desglose.
- `StreamScene`: `aside` pone el chat al lado, y `facts`, hasta tres datos abajo.
- `Slider`: con `label="bottom"` ya no deja 14 px de más debajo.

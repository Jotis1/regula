---
"@jotis-me/react": minor
---

La cuenta atrás no se retrasa, el chat del panel se desplaza y las piezas del directo aguantan datos que faltan.

- `StreamCountdown` y `StreamScene`: la cuenta sigue el reloj aunque la página se bloquee o se repinte sin parar, y sale bien en una página ya generada. `onEnd` avisa al llegar a cero.
- `ChatBox`: con `onSelect`, la lista se desplaza hasta los mensajes que no caben. `announce={false}` calla los mensajes nuevos en un lector de pantalla. `translucent` es más opaco, para leerse también sobre blanco. Un nombre largo acaba en puntos suspensivos y no da la vuelta al texto.
- `StreamAlert` y `StreamEvents`: `labels` cambia los textos de cada tipo de evento. «1 espectador» y «1 bit» salen en singular. En `StreamEvents`, un evento igual al anterior entra con su animación.
- `StreamGoal`: `currency` escribe las dos cifras como dinero. Con la meta a cero ya no dice que está conseguida.
- `StreamStatus`: un lector de pantalla anuncia solo el cambio de estado, y no cada cifra. Una categoría larga se reparte en líneas en vez de salirse.
- `StreamPinnedMessage`: enseña el importe de un Super Chat.
- `NowPlaying`, `ChatBadge` y los emotes: si la imagen no carga, queda el icono o el nombre. Sin la duración de la canción no hay barra.
- `ChannelPanel`, `StreamPoll`, `CamFrame` y las demás piezas del directo: un texto sin espacios ya no se sale de su caja.

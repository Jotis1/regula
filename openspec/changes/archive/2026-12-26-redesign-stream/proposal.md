# Proposal

## Why

Los componentes de Stream solo conocen Twitch, tienen cinco insignias y tratan igual a un seguidor nuevo que a un raid de mil personas. Los iconos se eligieron cuando el paquete tenía sesenta. La maqueta nueva ya está vista, así que toca llevarla al paquete.

## What Changes

- **Varias plataformas:** los mensajes, los eventos y las alertas aceptan `platform` (`twitch` o `youtube`) y llevan su logo en blanco. Sin `platform` no sale ningún logo. `StreamStatus` suma los espectadores de cada plataforma y enseña el desglose.
- **Eventos:** de 8 a 18, con los de YouTube (suscriptor, miembro, aniversario, membresías regaladas, Super Chat, Super Sticker y joyas) y los que faltaban de Twitch (racha, donación benéfica y tren del hype). Cada uno con su icono. El dinero acepta `currency`.
- **`StreamAlert`:** tres tamaños, `sm`, `md` y `lg`. Los deciden el tipo y la cantidad, y `size` los fija a mano.
- **`ChatBadge`:** de 5 a 29 insignias en cuatro familias, y una imagen para las propias del canal.
- **`ChatBox`:** respuestas, primer mensaje, anuncios, destacados con puntos, Super Chats, eventos y mensajes eliminados. También tres tamaños de texto y, con `animate`, los mensajes suben con suavidad al llegar uno.
- **Emotes:** `ChatBox` y `StreamPinnedMessage` cambian palabras por imágenes con `emotes`. `sevenTvEmotes` convierte la respuesta de 7TV. Regula no se conecta a 7TV: lo hace la app.
- **Cifras y barras que se mueven:** `StreamGoal`, `StreamPoll`, `StreamCounter`, `StreamStatus` y la cifra de una alerta al entrar. `StreamGoal` gana `icon` y `level`, para el tren del hype.
- **`StreamScene`:** acepta el chat al lado (`aside`) y hasta tres datos abajo (`facts`).
- **`Slider`:** con `label="bottom"` deja de reservar 14 px que no usa.
- **Normas:** `CMP-012` admite que las cifras y las barras se muevan al cambiar, y los emotes animados del público. `CMP-013` dice que los logos de plataforma van en blanco.
- **BREAKING** `ChatBadge`: `kind` pasa a llamarse `type`, y el tipo `ChatBadgeKind`, `ChatBadgeType`.

Cambia el aspecto sin cambiar el código de la app: iconos de eventos e insignias, y el tamaño por defecto de las alertas (un seguidor se ve más pequeño y un raid llega a 640 px). Con `size="md"` se quedan en 480.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: plataformas, eventos, tamaños de alerta, insignias, tipos de mensaje, emotes, cifras que se mueven, escena con chat y hueco de `Slider`.
- `engineering-standards`: lo que dicen `CMP-012` y `CMP-013`.
- `docs-site`: las fichas enseñan todas las insignias y todos los eventos, y un chat con emotes.

## Impact

- **`packages/react`:** 10 de los 16 componentes de Stream, `Slider`, `internal/stream.ts`, `internal/chat-line.tsx`, el catálogo de textos y `size-budget.json`.
- **`apps/docs`:** fichas, ejemplos interactivos, dibujos de normas, portada, e2e y capturas.
- **Dependencias:** ninguna nueva.
- **Versión:** `minor`, la 0.20.0.

# Design

## Context

- Maqueta vista el 2026-12-26: <https://claude.ai/artifact/44xndmxfyZkbJhs2St27TZ>. Es privada.
- Los componentes de Stream se pueden pintar en el servidor. Solo son de cliente la cuenta atrás y el lienzo de las escenas. `AnimatedNumber` es de cliente, pero se usa desde una página de servidor.
- `@jotis-me/react` no importa `@jotis-me/assets`: los logos los pasa la app.
- `ChatLine` es la fila que comparten `ChatBox` y `StreamPinnedMessage`.
- `ChatBadge` pinta hoy como «Suscriptor» cualquier insignia que no conoce.

## Goals / Non-Goals

**Goals:**

- Lo que ya usa una app sigue funcionando, salvo el nombre `kind`.
- Todo lo que llega del público sigue siendo texto plano.

**Non-Goals:**

- Conectarse a Twitch, YouTube o 7TV, o moderar el chat.
- Kick y TikTok. Añadirlos será sumar un logo y un nombre; de Kick aún no hay logo en `@jotis-me/assets`.
- `CamFrame`, `NowPlaying`, `ChannelBanner`, `ChannelPanel`, `StreamCountdown` y `StreamMeter`: se quedan como están.
- Los tamaños de banner de YouTube.

## Decisions

### D1. Los logos van dentro del paquete

`platform` es un dato que llega con cada mensaje, así que la app no puede pasar un nodo cada vez. Los dos dibujos se copian en un archivo interno, en `currentColor`, y un test comprueba que son los de `@jotis-me/assets`. Se descartó depender de ese paquete por dos dibujos.

El logo sale solo si el dato trae `platform`. Quien emite en una sola plataforma no la pasa. Se descartó mostrarlo solo cuando hay dos plataformas a la vista: aparecería y desaparecería según quién escriba.

### D2. Un solo nombre cambia

Repasados los 16 componentes, `ChatBadge` es el único que usa `kind`; los demás usan `type` o `variant`. `StreamPoll` llama `motion` a lo que otros cinco llaman `state`, porque su `state` es el de la votación: se queda así, ya que igualarlo obligaría a cambiar cinco para arreglar uno.

Los nombres nuevos siguen el estilo de los que hay: `memberGift`, `superChat`, `superSticker`.

### D3. Tamaño de la alerta

| Tamaño | Cuándo |
| --- | --- |
| `sm` | Seguidor, suscriptor de YouTube, canje y racha, si no traen mensaje |
| `md` | Todo lo demás |
| `lg` | Raid y tren del hype; 10 o más regalos; 1.000 bits o más; 50 euros o más |

El límite de 50 solo vale en euros: 50 yenes no son lo mismo. Con otra moneda, la alerta es `md` salvo que se fije `size`.

### D4. Insignias que no se conocen

Una insignia desconocida deja de pintarse como «Suscriptor», porque dice algo falso de esa persona: no se pinta. Las del canal van como `{ src, title }` en `badges`, o con `src` en `ChatBadge`. Los colores son los de la maqueta: ninguna insignia depende solo del color, porque cada una lleva su icono y su nombre.

### D5. Tipos de mensaje

`ChatMessage` gana `type`: `message` (por defecto), `highlight`, `announcement`, `superChat`, `event` y `deleted`. `replyTo` y `first` son campos aparte, porque un mensaje destacado también puede ser una respuesta. Un mensaje eliminado no deja su texto en el HTML. Con `onSelect`, los eventos y los eliminados no se pueden elegir.

### D6. Emotes

- `emotes` es un objeto de nombre a `{ url, still, width, height, overlay }`. Sirve igual para 7TV, Twitch o cualquier otro.
- Se busca por palabra entera y solo entre las claves propias del objeto. Una palabra como `constructor` se queda en texto.
- La versión quieta usa `<picture>` con `prefers-reduced-motion`, sin JavaScript.
- `width` y `height` reservan el hueco, así que el chat no salta al cargar la imagen.
- `overlay` se pinta encima del emote anterior. Sin emote delante, se pinta solo.
- `sevenTvEmotes` recibe `unknown`, se salta lo que no tenga la forma esperada y solo deja pasar direcciones `https`.

### D7. Cifras

Se reutiliza `AnimatedNumber`, con sus 260 ms y su salto directo con movimiento reducido. La cifra de una alerta cuenta desde cero solo con `state="enter"`; un lector encuentra siempre la final. `StreamCounter` cambia su fundido por lo mismo, para que haya una sola regla. Al sumar uno, la cifra cambia de golpe: no hay valores intermedios.

### D8. Chat que sube

Con `animate`, el hueco del mensaje nuevo se abre en 250 ms y empuja a los demás. Con movimiento reducido, solo el fundido.

### D9. La escena

Con `aside`, el título y la cuenta van a la izquierda y el chat a la derecha. Sin `aside`, la escena es la de ahora. `facts` sustituye al pie de `channel`, `next` y `handle`; sin `facts`, ese pie sigue. En un lienzo de 1920 el chat va en `size="lg"`, de 28 px.

### D10. La norma de medidas no cambia

En la maqueta decía que `CMP-011` cambiaría por la alerta de 640 px. Al leerla he visto que solo fija lo que pide Twitch (escenas, banner, paneles, emotes e insignias) y no nombra las alertas. No se toca.

## Risks / Trade-offs

- **Pedir emotes a 7TV enseña la IP de quien tiene el chat abierto.** En OBS es la del streamer; en una web pública, la de cada visitante. → Va escrito en la ficha.
- **7TV puede cambiar su API.** → `sevenTvEmotes` devuelve un objeto vacío si no entiende la respuesta, y el chat se queda en texto.
- **Un emote animado es un bucle en pantalla.** → Lo manda el público y no la interfaz. `CMP-012` lo admite solo ahí y pide la versión quieta con movimiento reducido.
- **29 iconos pesan más.** → Se mide y se anota en `size-budget.json`. Un chat los necesita todos, porque no sabe quién va a escribir.
- **La lista de insignias de Twitch no es oficial.** No se ha encontrado una completa. → Los nombres son de Regula y la app traduce los suyos; una que falte se pone con imagen.
- **Normas de marca.** Comprobado el 2026-12-26: [Twitch](https://brand.twitch.tv/brand/) admite sus logos en negro, blanco o su morado, y pide el blanco sobre fondo oscuro. [YouTube](https://www.youtube.com/intl/en_us/howyoutubeworks/resources/brand-resources/) admite el icono en rojo, casi negro o blanco. Los márgenes y el tamaño mínimo no se han mirado.

## Migration Plan

- Cambiar `<ChatBadge kind="mod" />` por `<ChatBadge type="mod" />`. TypeScript lo señala.
- Quien quiera las alertas de siempre pone `size="md"`.

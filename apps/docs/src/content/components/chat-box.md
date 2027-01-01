---

name: ChatBox
description: "Chat del directo para overlay, de Twitch y YouTube a la vez: insignias, emotes, Super Chats, respuestas y anuncios."
interactive: false
---

**Cuándo usarlo.** En OBS, como fuente de navegador. Los mensajes van a 20/30px, pensados para leerse sobre vídeo a 1080p; `size="lg"` es para una escena de 1920 px y `sm`, para un panel. El nombre usa la escala `utility-<tono>-700` (`tone`: `brand`, `sky`, `emerald`, `pink`, `purple`, `orange`, `indigo`, `neutral`), siempre en semibold y seguido de dos puntos, así que el color no es lo único que lo distingue del texto.

**Translúcido.** `translucent` mezcla el fondo, al 90 %, con transparencia y le aplica `backdrop-blur-lg`: así hasta el texto más tenue se lee sobre blanco. Si el navegador no soporta `color-mix`, se queda en sólido. En OBS antiguo, usa el sólido.

**Tipos de mensaje.** `type` dice qué es: `message` (por defecto), `highlight` (pagado con puntos), `announcement`, `superChat` (con `amount` y `currency`), `event` (con `event`, que pone el icono, y `text`, que lo cuenta) y `deleted`. Cada uno lleva su rótulo, no solo un color. De un mensaje eliminado no queda el texto en la página.

**Respuestas y primer mensaje.** `replyTo` (`{ user, text }`) pone encima, en una línea, a quién responde. `first` avisa de que es el primer mensaje de alguien en el canal. Los dos se pueden sumar a `highlight` y `announcement`.

**Varias plataformas.** Junta en `messages` los de cada una y pon `platform` (`twitch` o `youtube`): sale su logo, en blanco, delante del nombre. Si emites en una sola, no lo pongas.

**Emotes.** `emotes` es un objeto con el nombre de cada emote y su imagen: `{ url, still?, width?, height?, overlay? }`. Cada palabra del texto que sea un nombre entero se cambia por su imagen, y un mensaje solo de emotes los enseña más grandes. `still` es la versión quieta, para quien pide menos movimiento. `width` y `height` guardan el sitio mientras carga. `overlay` se pinta encima del emote anterior. Si la imagen no carga, se lee su nombre.

**Emotes de 7TV.** Tu app pide el conjunto a `https://7tv.io/v3/emote-sets/<id>` y se lo pasa a `sevenTvEmotes`, que devuelve el objeto para `emotes`. Regula no pide nada por su cuenta. Las imágenes sí se cargan de los servidores de 7TV, que ven la IP de quien abre la página: en OBS es la tuya, pero si pones el chat en una web, díselo a quien la visite.

**Movimiento.** Con `animate`, el mensaje nuevo se abre sitio en 250 ms y los demás suben con él. Con menos movimiento, solo aparece con un fundido.

**Enlaces.** Las direcciones que empiezan por `http://`, `https://` o `www.` se ven subrayadas y en el color de marca, sin la puntuación del final («mira https://jotis.me.» marca `https://jotis.me`). Se marcan pero no se pulsan: en OBS no hay clic, y abrir lo que escribe cualquiera del público es una puerta al phishing. Siguen siendo texto plano. `jotis.me` sin `www.` ni protocolo no se marca, para no confundir «v1.2» con una dirección.

**Nombre e insignias.** Las insignias, el nombre y los dos puntos van siempre juntos en la misma línea, con las insignias centradas en altura con el nombre. Un mensaje largo parte después del nombre, y un nombre que no cabe en la línea acaba en puntos suspensivos.

**Seleccionable.** Con `onSelect`, cada mensaje con `id` es un botón que llama a `onSelect` con el mensaje, salvo los eventos y los eliminados. La lista se desplaza: empieza por el más nuevo y se puede subir a los que no caben, también con el teclado. `selectable: false` deja fuera uno concreto (un bot). Sin `onSelect`, el chat es de solo lectura, como en un overlay.

**En pausa mientras eliges.** Con `onSelect`, el chat se para con el ratón encima o con el foco del teclado dentro, para que el mensaje no se mueva justo antes del clic. Si llegan otros, lo dice abajo («Chat en pausa», `labels.paused`), y al salir aparecen todos. Un mensaje borrado sí se va al momento. Con el dedo no se para. En Astro necesita estar en una isla.

**Qué hace el clic.** En un panel de control, un mensaje que se puede pulsar puede hacer pensar que se borra o que se banea a su autor. Por eso cada mensaje seleccionable lleva a la derecha la chincheta de `StreamPinnedMessage` con «Destacar». Con ratón sale al pasar por encima o con el foco, y siempre ocupa su sitio, así que el texto no se mueve. En táctil, sin hover, se ve siempre la chincheta sola, y en un chat de menos de 384 px tampoco lleva texto, para dejarle sitio al nombre. El de `selectedId` lleva `aria-pressed`, la raya de 2px en `fg-brand-primary` de las líneas destacadas de `CodeSnippet` sobre un fondo de marca, y la marca «Destacado». El fondo es `bg-brand-primary` al 15 % y no `bg-brand-primary_alt`, porque el chat siempre va en oscuro y ahí ese token es el mismo gris que el chat. El nombre accesible empieza por la acción: «Destacar el mensaje de lucia_88: ¿Has mirado detrás del cuadro?». Si eliges para otra cosa, cambia los textos con `labels` y la chincheta con `selectIcon`.

**Moderar.** Cada mensaje es un botón, y un botón no puede llevar otros dentro. Elige el mensaje, y pon las acciones en una barra debajo del chat, con su sitio siempre reservado para que el chat no cambie de alto. En un chat rápido, guarda los últimos 200 mensajes y pon `announce={false}`: un lector de pantalla no puede leerlos todos.

```tsx
<ChatBox
	size="sm"
	messages={messages}
	onSelect={setPicked}
	selectedId={picked?.id}
	selectIcon={Shield01}
	labels={{ select: "Moderar", selected: "Elegido", selectName: (_, user) => `Moderar el mensaje de ${user}` }}
/>
<div className="flex min-h-9 flex-wrap items-center gap-2">
	{picked ? (
		<>
			<p className="text-sm text-secondary">Mensaje de {picked.user}</p>
			<Button size="sm" onClick={pin}>Fijar</Button>
			<Button size="sm" hierarchy="secondary" onClick={remove}>Borrar</Button>
			<Button size="sm" hierarchy="secondary" onClick={silence}>Silenciar</Button>
		</>
	) : (
		<p className="text-sm text-tertiary">Elige un mensaje para moderarlo.</p>
	)}
</div>
```

**Evita.** Pasar de 12 mensajes visibles. Nombres con colores libres: usa los tonos del sistema, o el chat parecerá una caja de rotuladores. Pintar `text` como HTML: es texto plano.

**Mensajes que se conservan.** Cada mensaje se reconoce por su `id` o, si no lo tiene, por usuario y texto. En una ventana deslizante (entra uno y sale el más antiguo) solo se monta y se anima el nuevo. Dos mensajes iguales de la misma persona no se distinguen sin `id`: pon el que da la plataforma.

**Ampliaciones sobre la guía.** `onSelect`, `selectedId`, `selectable` y `labels`, para elegir un mensaje desde un panel de control (destacarlo en pantalla, por ejemplo); `announce`; los enlaces marcados, los tipos de mensaje, las plataformas, los emotes y `size`.

**Diferencias con la guía.** `text` es texto (`string`), no un nodo: llega del público. Los dos puntos tras el nombre son texto real y no un adorno de CSS, para que los lea cualquier lector de pantalla. El translúcido mezcla el color en `oklab` (la guía, en `srgb`): al mezclar con transparente sale el mismo color.

**Accesibilidad.** Es un registro (`role="log"`, `aria-live="polite"`) llamado "Chat del directo" (se cambia con `aria-label`). Un lector de pantalla lee cada mensaje nuevo; en un chat rápido junto a otra cosa, `announce={false}` lo calla.

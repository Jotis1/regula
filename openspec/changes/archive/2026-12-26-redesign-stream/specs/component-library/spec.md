## MODIFIED Requirements

### Requirement: Contadores del directo
`StreamCounter` SHALL enseñar en horizontal hasta dos contadores, cada uno con su texto y su cifra tabular. Al cambiar una cifra, SHALL pasar por los valores intermedios, si los hay, sin desplazarse. Un valor que no sea un entero de 0 o más SHALL pintarse como 0.

#### Scenario: Dos contadores
- **WHEN** se pinta `StreamCounter` con «Muertes» a 37 y «Sustos» a 12
- **THEN** se ven los dos en una fila, con las cifras en números tabulares

#### Scenario: Cambio de cifra
- **WHEN** «Muertes» pasa de 37 a 60
- **THEN** la cifra sube hasta 60 sin moverse de su sitio y sin enseñar decimales

### Requirement: Variantes de progreso y slider
`ProgressBar` SHALL ofrecer la etiqueta flotante encima y debajo. `Slider` SHALL ofrecer el rango con dos mandos, la etiqueta debajo y la flotante encima con tooltip, manejable con el teclado en los dos mandos. Con la etiqueta debajo, `Slider` SHALL reservar solo el alto que esta ocupa.

#### Scenario: Rango
- **WHEN** el usuario mueve con las flechas el mando izquierdo de un `Slider` con `range`
- **THEN** cambia solo el mínimo, que nunca pasa del máximo, y cada mando tiene su nombre accesible

#### Scenario: Etiqueta debajo
- **WHEN** se pinta un `Slider` con `label="bottom"`
- **THEN** la caja del componente termina donde termina la etiqueta, con un píxel de diferencia como mucho

## ADDED Requirements

### Requirement: Cifras y barras del directo
En los componentes de Stream, una cifra o una barra SHALL ir hasta su valor nuevo en 300 ms como mucho cuando cambia el dato, y al momento con movimiento reducido. La cifra de una alerta SHALL contar desde cero solo cuando la alerta entra. Un lector de pantalla SHALL encontrar siempre el valor final.

#### Scenario: Meta que sube
- **WHEN** `current` de `StreamGoal` pasa de 840 a 900
- **THEN** la cifra y la barra van juntas hasta 900, y un lector de pantalla no encuentra ningún valor intermedio

#### Scenario: Alerta que entra
- **WHEN** se pinta un raid de 1.284 con `state="enter"` y movimiento reducido
- **THEN** se lee 1.284 desde el principio

### Requirement: Plataforma en el directo
Los mensajes del chat, los eventos y las alertas SHALL admitir `platform`, con `twitch` o `youtube`. Con ella SHALL verse el logo de esa plataforma en blanco, con su nombre para lectores de pantalla. Sin ella SHALL NOT verse ningún logo. `StreamStatus` SHALL admitir los espectadores por plataforma y enseñar la suma y el desglose.

#### Scenario: Chat de dos plataformas
- **WHEN** `ChatBox` recibe un mensaje de Twitch y otro de YouTube con su `platform`
- **THEN** cada fila lleva el logo de la suya, en blanco

#### Scenario: Sin plataforma
- **WHEN** los mensajes no traen `platform`
- **THEN** no hay ningún logo ni hueco para él

#### Scenario: Espectadores de las dos
- **WHEN** `StreamStatus` recibe 842 espectadores de Twitch y 516 de YouTube
- **THEN** enseña 1.358 y, al lado, 842 y 516 con el logo de cada una

### Requirement: Eventos de Twitch y YouTube
`StreamAlert` y `StreamEvents` SHALL admitir 18 tipos de evento. A los ocho que ya había se suman racha de directos, donación benéfica, tren del hype, nuevo suscriptor de YouTube, nuevo miembro, aniversario de miembro, membresías regaladas, Super Chat, Super Sticker y regalo con joyas. Cada tipo SHALL tener su icono, su etiqueta y su texto por defecto. El dinero SHALL escribirse en la moneda de `currency`, y en euros si no se dice.

#### Scenario: Super Chat en dólares
- **WHEN** se pinta `StreamAlert` con `type="superChat"`, `amount={20}` y `currency="USD"`
- **THEN** la cifra se lee en dólares, no en euros

#### Scenario: Moneda que no existe
- **WHEN** `currency` no es un código de moneda válido
- **THEN** la alerta se pinta con la cifra sin moneda y sin dar error

### Requirement: Tamaño de la alerta según lo que pasa
`StreamAlert` SHALL tener los tamaños `sm`, `md` y `lg`. Sin `size`, SHALL decidirlo el evento: `sm` para seguidor, suscriptor de YouTube, canje y racha sin mensaje; `lg` para raid, tren del hype, 10 regalos o más, 1.000 bits o más y 50 euros o más; y `md` para lo demás. Con una moneda que no sea el euro, la cantidad SHALL NOT decidir el tamaño. Ningún tamaño SHALL salirse de su contenedor.

#### Scenario: Seguidor
- **WHEN** se pinta `StreamAlert` con `type="follow"`
- **THEN** es una píldora de una línea

#### Scenario: Raid
- **WHEN** se pinta `StreamAlert` con `type="raid"` y `amount={1284}`
- **THEN** mide 640 px de ancho y la cifra es lo más grande

#### Scenario: Canje con mensaje
- **WHEN** un canje trae `message`
- **THEN** la alerta es `md` y el mensaje se lee

#### Scenario: Tamaño a mano
- **WHEN** se pinta un raid con `size="md"`
- **THEN** mide 480 px de ancho

#### Scenario: Contenedor estrecho
- **WHEN** una alerta `lg` está en un hueco de 320 px con un nombre de 25 caracteres
- **THEN** no se sale del hueco

### Requirement: Insignias del chat
`ChatBadge` SHALL ofrecer con `type` 29 insignias en cuatro familias (canal, apoyo, momentos y plataforma), con su color y su icono, y SHALL admitir una imagen propia con su nombre. Una insignia que no conoce SHALL NOT pintarse.

#### Scenario: Insignia propia del canal
- **WHEN** un mensaje trae en `badges` una imagen con el título «Suscriptor de 12 meses»
- **THEN** se ve esa imagen al tamaño de las demás y un lector la llama «Suscriptor de 12 meses»

#### Scenario: Insignia desconocida
- **WHEN** un mensaje trae la insignia `constructor` o cualquier otra que no está en la lista
- **THEN** el mensaje se pinta sin ella y sin error

### Requirement: Tipos de mensaje en el chat
`ChatBox` SHALL distinguir a la vista, y con texto además de color, los mensajes destacados con puntos, los anuncios, los Super Chats con su cantidad, los eventos, los eliminados, las respuestas y el primer mensaje de alguien. El texto de un mensaje eliminado SHALL NOT estar en el HTML. Los rótulos SHALL poder cambiarse con `labels`. Los eventos y los eliminados SHALL NOT poder elegirse con `onSelect`.

#### Scenario: Respuesta
- **WHEN** un mensaje trae `replyTo` con usuario y texto
- **THEN** encima se lee a quién responde, en una sola línea

#### Scenario: Mensaje eliminado
- **WHEN** un mensaje pasa a `type="deleted"`
- **THEN** se lee «Mensaje eliminado» y su texto ya no está en la página

#### Scenario: Super Chat
- **WHEN** llega un mensaje con `type="superChat"` y `amount={20}`
- **THEN** se ven el nombre, «20,00 €» y el texto

### Requirement: Tamaño y entrada del chat
`ChatBox` SHALL tener los tamaños de texto `sm`, `md` (el de por defecto, 20 px) y `lg`, para un lienzo de 1920 px. Con `animate`, al llegar un mensaje los demás SHALL subir con él en 250 ms, sin saltos al terminar. Con movimiento reducido SHALL verse solo el fundido.

#### Scenario: Llega un mensaje
- **WHEN** entra un mensaje de dos líneas en un `ChatBox` con `animate`
- **THEN** los anteriores suben poco a poco y ninguno salta

### Requirement: Emotes en el chat
`ChatBox` y `StreamPinnedMessage` SHALL cambiar por su imagen cada palabra del texto que sea el nombre de un emote de `emotes`, con el nombre como texto alternativo. Un mensaje solo de emotes SHALL enseñarlos más grandes. Un emote superpuesto SHALL pintarse encima del anterior. Con movimiento reducido SHALL usarse la versión quieta, si la hay. La librería SHALL NOT pedir la lista de emotes a ningún servidor.

#### Scenario: Palabra que es un emote
- **WHEN** el texto es «hola gatoOk» y `emotes` tiene `gatoOk`
- **THEN** se lee «hola» seguido de la imagen, con `alt="gatoOk"`

#### Scenario: Parte de una palabra
- **WHEN** el texto es «gatoOkey»
- **THEN** se queda en texto

#### Scenario: Palabra reservada
- **WHEN** el texto es «constructor» o «__proto__»
- **THEN** se queda en texto y sin error

#### Scenario: Emote superpuesto
- **WHEN** el texto es «gatoSusto nieve» y `nieve` es superpuesto
- **THEN** `nieve` se ve encima de `gatoSusto`, en el mismo hueco

#### Scenario: La imagen tarda
- **WHEN** la imagen de un emote con medidas aún no ha cargado
- **THEN** su hueco ya está reservado y el chat no salta al cargarla

### Requirement: Emotes de 7TV
La librería SHALL exportar `sevenTvEmotes`, que convierte un conjunto de emotes de la API de 7TV en el objeto que acepta `emotes`, con su versión quieta, sus medidas y si es superpuesto. Lo que no tenga la forma esperada o no lleve a una dirección `https` SHALL saltárselo.

#### Scenario: Conjunto de 7TV
- **WHEN** recibe la respuesta del conjunto global de 7TV
- **THEN** devuelve sus emotes por nombre, con los superpuestos marcados

#### Scenario: Respuesta rara
- **WHEN** recibe `null`, un texto o un objeto sin emotes
- **THEN** devuelve un objeto vacío, sin error

### Requirement: Nivel en la meta
`StreamGoal` SHALL admitir un icono y un nivel junto a su nombre, para metas por niveles como el tren del hype.

#### Scenario: Tren del hype
- **WHEN** se pinta `StreamGoal` con `label="Tren del hype"` y `level={2}`
- **THEN** se lee «Nivel 2» junto al nombre

### Requirement: Escena con el chat al lado
`StreamScene` SHALL admitir un contenido al lado, como el chat, y hasta tres datos con su rótulo en el pie. Sin ellos, SHALL verse como antes.

#### Scenario: Pausa con chat
- **WHEN** se pinta `StreamScene` con `variant="brb"`, un `ChatBox` al lado y tres datos
- **THEN** el título y la cuenta van a la izquierda, el chat a la derecha y los tres datos abajo, sin taparse

#### Scenario: Escena de siempre
- **WHEN** se pinta `StreamScene` sin contenido al lado y sin datos
- **THEN** se ve centrada y con el pie del canal

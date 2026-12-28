## ADDED Requirements

### Requirement: Cuenta atrás que no se para
`StreamCountdown` y la cuenta de `StreamScene` SHALL enseñar lo que falta según el reloj, aunque la página se repinte sin parar, se bloquee o se generara antes. `onEnd` SHALL llamarse una vez por cuenta al llegar a cero, también si la hora ya había pasado al abrir la página. Con `now` MUST NOT llamarse.

#### Scenario: Chat rápido
- **WHEN** la página se repinta cuatro veces por segundo con un `Date` nuevo cada vez
- **THEN** la cuenta sigue bajando

#### Scenario: Página bloqueada
- **WHEN** se pinta con `seconds={60}` y la página se bloquea seis segundos
- **THEN** al volver marca seis segundos menos

#### Scenario: Página ya generada
- **WHEN** el servidor pintó 00:05 y la hora ya ha pasado al abrirla
- **THEN** marca 00:00 y se llama a `onEnd` una vez

### Requirement: Directo sin datos todavía
En los componentes de Stream, un número que no vale MUST NOT verse como «NaN». Sin una duración válida, `NowPlaying` MUST NOT pintar la barra. Con la meta a cero, `StreamGoal` MUST NOT darla por conseguida. Una portada, una insignia o un emote que no carga SHALL dejar su icono o su texto.

#### Scenario: Canción sin duración
- **WHEN** `NowPlaying` recibe `progress={NaN}`
- **THEN** no hay barra

#### Scenario: Meta sin cargar
- **WHEN** `StreamGoal` recibe `current={5}` y `goal={0}`
- **THEN** la barra está vacía y no dice «Meta conseguida»

#### Scenario: Emote que no carga
- **WHEN** falla la imagen de un emote
- **THEN** se lee su nombre dentro del mensaje

### Requirement: Mensajes del chat a salvo de su contenido
En los mensajes y las alertas del directo, el nombre y el texto SHALL aislar su dirección de escritura, para que ninguno dé la vuelta al resto. Un nombre que no cabe en una línea SHALL cortarse con puntos suspensivos. `StreamPinnedMessage` SHALL enseñar el importe de un Super Chat.

#### Scenario: Nombre que da la vuelta
- **WHEN** el nombre lleva el carácter U+202E y el mensaje dice «hola a todos»
- **THEN** el mensaje se lee «hola a todos»

#### Scenario: Super Chat fijado
- **WHEN** se fija un Super Chat de 50 € sin texto
- **THEN** se ven el nombre y los 50 €

### Requirement: Llegar a los mensajes que no caben
Con `onSelect`, `ChatBox` SHALL poder desplazarse, empezar por el mensaje más nuevo y llevar a la vista el mensaje que recibe el foco. Con `announce={false}`, MUST NOT anunciar los mensajes nuevos a un lector de pantalla. Con `translucent`, sus textos SHALL tener un contraste de al menos 4,5:1 sobre cualquier fondo.

#### Scenario: Foco en uno de arriba
- **WHEN** hay 30 mensajes en 200 px y el foco llega al más antiguo
- **THEN** ese mensaje se ve

#### Scenario: Sobre blanco
- **WHEN** un `ChatBox` `translucent` está sobre un fondo blanco
- **THEN** una respuesta se lee con 4,5:1 o más

### Requirement: Textos de los eventos en otro idioma
`StreamAlert` y `StreamEvents` SHALL admitir `labels` con el nombre, la unidad y la frase de cada tipo de evento. Sus textos por defecto SHALL concordar con la cifra. `StreamGoal` SHALL admitir `currency` y SHALL escribir sus dos cifras con el mismo formato.

#### Scenario: Un espectador
- **WHEN** entra un raid de una persona
- **THEN** dice «1 espectador», en singular

#### Scenario: Meta en euros
- **WHEN** se pinta `StreamGoal` con `current={50.3}`, `goal={100}` y `currency="EUR"`
- **THEN** se leen «50,30 €» y «100,00 €»

### Requirement: Directo que cabe
En los componentes de Stream, un texto sin espacios SHALL partirse o cortarse dentro de su caja. `StreamStatus` SHALL repartirse en líneas sin salirse de su borde.

#### Scenario: Correo largo en el panel
- **WHEN** `ChannelPanel` mide 320 px y una fila lleva un correo de 45 caracteres
- **THEN** el correo se parte dentro del panel

#### Scenario: Estado en el móvil
- **WHEN** `StreamStatus` lleva espectadores y una categoría larga a 360 px
- **THEN** todo el texto queda dentro de su borde

### Requirement: Avisos del directo con medida
`StreamStatus` SHALL anunciar a un lector de pantalla solo el cambio de estado, no el de espectadores ni el de tiempo. En `StreamEvents`, un evento nuevo igual a otro anterior SHALL entrar con su animación.

#### Scenario: Sube la audiencia
- **WHEN** `viewers` cambia cada segundo
- **THEN** no se anuncia nada

#### Scenario: Dos donaciones iguales
- **WHEN** entra una donación igual a la última
- **THEN** la fila nueva es la que se anima

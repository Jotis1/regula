## ADDED Requirements

### Requirement: Vídeo entero y con su duración
`VideoPlayer` SHALL enseñar el vídeo entero, sin recortarlo, también en pantalla completa. SHALL enseñar su duración aunque el vídeo cargue antes que la página, y SHALL decir que no se ha podido cargar si falla. En un iPhone, el botón de pantalla completa SHALL abrir la del sistema.

#### Scenario: Vídeo vertical
- **WHEN** se reproduce un vídeo vertical
- **THEN** se ve entero, con negro a los lados

#### Scenario: Página pintada en el servidor
- **WHEN** el vídeo carga antes de que React llegue
- **THEN** el reproductor enseña su duración, no «0:00»

#### Scenario: Dirección rota
- **WHEN** `src` no existe
- **THEN** sale un aviso en lugar del botón de reproducir

### Requirement: Subtítulos del vídeo
`VideoPlayer` SHALL admitir pistas de subtítulos en `tracks`. Con alguna, SHALL haber un botón con nombre para ponerlos y quitarlos.

#### Scenario: Poner los subtítulos
- **WHEN** hay una pista y se pulsa el botón de subtítulos
- **THEN** se ven los subtítulos y el botón queda marcado

### Requirement: Controles del vídeo que se esconden
Mientras se reproduce, los controles de `VideoPlayer` SHALL esconderse tras unos segundos sin usarlos. En pausa o con el foco dentro SHALL quedarse a la vista. SHALL volver al mover el puntero, tocar o llegar con el teclado.

#### Scenario: Llegar con Tab
- **WHEN** los controles están escondidos y el foco llega a uno de ellos
- **THEN** se ven todos

### Requirement: Texto de MessageInput desde la app
`MessageInput` SHALL admitir `value`, `defaultValue` y `onChange`, y SHALL crecer con el texto hasta un tope. En una pantalla táctil, Enter SHALL saltar de línea en vez de enviar.

#### Scenario: Meter un emoji
- **WHEN** la app añade un emoji a `value`
- **THEN** sale en el campo y se envía con el resto del texto

#### Scenario: Enter en el móvil
- **WHEN** se pulsa Enter en una pantalla táctil
- **THEN** el texto salta de línea y no se envía

### Requirement: Adjuntos en MessageInput
Con `attachments`, `MessageInput` SHALL enseñarlos encima del texto y SHALL dejar enviar sin escribir nada.

#### Scenario: Solo un archivo
- **WHEN** hay un adjunto, el campo está vacío y se pulsa enviar
- **THEN** se llama a `onSend` con un texto vacío

### Requirement: Arrastrar el carrusel
Al arrastrar, la diapositiva de `Carousel` SHALL seguir al dedo o al ratón y, al soltar, pasar a la siguiente o volver a su sitio. Arrastrar sobre un enlace no SHALL abrirlo. Con una sola diapositiva no SHALL haber flechas ni puntos.

#### Scenario: Soltar antes de tiempo
- **WHEN** se arrastra 20 px y se suelta
- **THEN** la diapositiva vuelve a su sitio

#### Scenario: Arrastrar un enlace
- **WHEN** la diapositiva es un enlace y se arrastra 100 px a la izquierda
- **THEN** pasa a la siguiente y el enlace no se abre

### Requirement: Puntos de la tira hasta el final
En `Carousel` con `type="strip"`, los puntos SHALL marcar el último al llegar al final de la fila. Si todas las diapositivas caben a la vez, no SHALL haber puntos.

#### Scenario: Pantalla ancha
- **WHEN** caben cuatro de cinco diapositivas y la fila se desplaza hasta el final
- **THEN** se marca el quinto punto

### Requirement: Cabecera de CodeSnippet
Las pestañas de `CodeSnippet` que no caben SHALL desplazarse, y todas SHALL poder alcanzarse con el dedo y con el teclado. Con `title`, el bloque SHALL llevar encima ese texto, como el nombre del archivo.

#### Scenario: Seis pestañas a 320 px
- **WHEN** se pinta con seis pestañas a 320 px y se lleva el foco a la última
- **THEN** se ve entera y la página no se desplaza de lado

### Requirement: Colores de cada lenguaje
`CodeSnippet` SHALL colorear el código con las reglas de su `language`, también en cada pestaña. Un lenguaje que no conoce SHALL salir sin colorear.

#### Scenario: Un color en CSS
- **WHEN** `language` es `css` y el código lleva `#fff`
- **THEN** no se colorea como un comentario

#### Scenario: Un comentario de SQL
- **WHEN** `language` es `sql` y una línea acaba en `-- nota`
- **THEN** `-- nota` se colorea como un comentario, y `SELECT` como una palabra clave

### Requirement: Proporción de CompareSlider
Con `ratio`, la caja de `CompareSlider` SHALL guardar esa proporción a cualquier ancho.

#### Scenario: Foto en el móvil
- **WHEN** `ratio` es `16 / 9` y la caja mide 320 px de ancho
- **THEN** mide 180 px de alto

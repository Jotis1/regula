# Spec Delta

## ADDED Requirements

### Requirement: Botón que cede al pulsarlo
`Button`, `ButtonUtility` y `CloseButton` SHALL encoger un poco mientras se pulsan y volver al soltar. La zona que se pulsa no SHALL encoger, y la acción SHALL ocurrir al soltar, sin esperar a la animación. Los botones desactivados, los que están cargando y los que tienen aspecto de enlace no SHALL encoger.

#### Scenario: Clic en el borde
- **WHEN** en Chromium, Firefox o WebKit se pulsa y se suelta a 1 px del borde de un `Button` de cualquier tamaño, también a todo el ancho
- **THEN** recibe el clic

#### Scenario: Botón desactivado
- **WHEN** se mantiene pulsado un `Button` con `disabled`
- **THEN** no cambia de tamaño

### Requirement: Indicador de carga que se abre hueco
Al pasar `loading` de `false` a `true` en un `Button` sin icono delante, el indicador SHALL aparecer abriéndose hueco, y al volver a `false` el hueco SHALL cerrarse. Un `Button` sin la prop `loading` SHALL conservar su HTML.

#### Scenario: Guardar
- **WHEN** `loading` pasa a `true` en un botón «Guardar cambios»
- **THEN** el ancho del botón crece de forma continua hasta el definitivo y el botón queda desactivado desde el primer momento

### Requirement: Indicador que se desliza
En `Tabs` y `ButtonGroup`, el indicador de la opción elegida SHALL deslizarse desde la anterior y ajustarse a su tamaño, en todos los tipos, tamaños y orientaciones. Elegir otra opción a mitad SHALL cambiar el rumbo desde donde está. Al cargar la página no SHALL moverse.

#### Scenario: Dos opciones seguidas
- **WHEN** se elige «Tablero» y, a mitad de la animación, «Mes»
- **THEN** el indicador va hacia «Mes» desde donde estaba, sin saltar, y «Mes» queda elegida al momento

#### Scenario: Cambio de tamaño
- **WHEN** se cambia el ancho de la ventana después de elegir
- **THEN** el indicador sigue justo sobre la opción elegida

### Requirement: Tirador que se estira
El tirador de `Toggle` SHALL ensancharse mientras se mantiene pulsado y recuperar su ancho por el camino, de modo que al llegar ya tenga su tamaño, con ratón y con toque, en los dos tamaños y las dos variantes.

#### Scenario: Toque rápido
- **WHEN** en una pantalla táctil se toca un `Toggle`
- **THEN** el tirador no cambia de ancho después de llegar a su sitio

### Requirement: Marca que se dibuja
En `Checkbox`, `Radio`, `RadioGroup` y `MultiSelect`, la marca SHALL dibujarse o crecer al elegir y fundirse entera al quitarla. Nada SHALL desaparecer de golpe ni mover el texto de al lado.

#### Scenario: Desmarcar
- **WHEN** se desmarca un `Checkbox`
- **THEN** la marca se funde a la vez que el fondo y no queda ningún resto a la vista

### Requirement: Entrada y salida de Modal y Slideout
`Modal` y `Slideout` SHALL entrar en 260 ms y salir en 160 ms cuando cambia `open`. Desde que empieza la salida, la página SHALL poder usarse y el foco SHALL volver a quien los abrió. Mientras salen SHALL verse su último contenido.

#### Scenario: Seguir trabajando
- **WHEN** se cierra un `Modal` y se pulsa enseguida un botón de la página
- **THEN** ese botón recibe el clic aunque el `Modal` aún se esté yendo

#### Scenario: Contenido que se vacía
- **WHEN** la app cierra con `open={false}` y a la vez deja `title` sin valor
- **THEN** el título anterior se ve hasta que termina la salida

#### Scenario: Abrir de nuevo a mitad
- **WHEN** `open` vuelve a `true` durante la salida
- **THEN** la capa se queda abierta con el foco dentro

### Requirement: Paneles que salen de su botón
Los paneles flotantes de `Dropdown`, `Select`, `DatePicker`, `MultiSelect`, `ContextMenu` y los demás componentes con la misma capa SHALL aparecer desplazándose desde quien los abre en 160 ms y volver hacia él al cerrarse, sin cambiar de tamaño. Las opciones SHALL poder elegirse desde el primer momento, con puntero y con teclado.

#### Scenario: Panel hacia arriba
- **WHEN** un `Select` se abre hacia arriba por falta de sitio
- **THEN** el panel aparece subiendo desde quien lo abre

#### Scenario: Lista larga con una opción elegida al final
- **WHEN** se abre un campo cuya opción elegida no cabe a la vista
- **THEN** la lista se abre con esa opción visible, la página no se desplaza y la lista sigue abierta

#### Scenario: Elegir con teclado sin esperar
- **WHEN** se abre un `Dropdown` con Enter y se pulsa enseguida flecha abajo y Enter
- **THEN** se ejecuta la opción

### Requirement: Accordion que se despliega
La respuesta de `Accordion` SHALL abrirse y cerrarse cambiando de alto en 260 ms, y el icono SHALL pasar de más a menos con ella. Cerrada, no SHALL recibir el foco ni leerse.

#### Scenario: Cerrar una pregunta
- **WHEN** se cierra una pregunta que tiene otras debajo
- **THEN** las de debajo suben de forma continua, sin un salto al final

#### Scenario: Enlace en una respuesta cerrada
- **WHEN** se recorre con Tab un `Accordion` cerrado cuya respuesta tiene un enlace
- **THEN** el foco no entra en el enlace

### Requirement: Bloques y submenús que se despliegan
`Disclosure` y los submenús de `SidebarNav`, con botón o nativos, SHALL abrirse y cerrarse cambiando de alto en 260 ms. Los nativos SHALL seguir funcionando sin JavaScript. Donde el navegador no permita animar el cierre, SHALL cerrarse al momento.

#### Scenario: Submenú nativo
- **WHEN** en Chromium, Firefox o WebKit se abre y se cierra un submenú de `SidebarNav` con `disclosure="native"`
- **THEN** los elementos de debajo se mueven de forma continua en los dos sentidos, sin un salto al final

#### Scenario: Submenú abierto al cargar
- **WHEN** se carga una página cuyo grupo actual ya está abierto
- **THEN** el submenú se ve abierto desde la primera pintura, sin moverse

### Requirement: Buscador que no hace esperar
`CommandMenu` SHALL entrar y salir en 160 ms, con el foco en su campo desde el primer momento. Los resultados SHALL cambiar sin animación al escribir.

#### Scenario: Escribir enseguida
- **WHEN** se pulsa Ctrl+K y se escribe «modal» sin esperar
- **THEN** el campo tiene las cinco letras

### Requirement: Tooltip que aparece con fundido
`Tooltip` SHALL aparecer y desaparecer con un fundido de 100 ms, sin desplazarse. Con uno ya abierto, pasar a otro disparador SHALL cambiarlo al momento.

#### Scenario: Recorrer una barra de iconos
- **WHEN** se pasa el puntero de un botón con `Tooltip` abierto al de al lado
- **THEN** se ve el segundo al momento y nunca hay dos a la vez

### Requirement: Avisos que se recolocan
En `ToastProvider`, un aviso SHALL entrar y salir con movimiento, y los demás SHALL ocupar su sitio de forma continua. Un aviso que está saliendo no SHALL contar para el máximo de cinco, ni recibir el foco ni el puntero.

#### Scenario: Cerrar uno del medio
- **WHEN** hay cuatro avisos y se cierra el tercero
- **THEN** los de encima bajan hasta su sitio sin ningún salto al terminar

### Requirement: Progreso que avanza
Al cambiar `value`, la barra de `ProgressBar` y el arco de `ProgressCircle` SHALL ir hasta el valor nuevo en 260 ms, a la vez que su número. `aria-valuenow` SHALL tener el valor nuevo desde el primer momento. Los dos SHALL seguir pudiéndose pintar en una página de servidor.

#### Scenario: De 37 a 84
- **WHEN** `value` pasa de 37 a 84
- **THEN** la barra y el número avanzan juntos hasta 84 y `aria-valuenow` vale 84 al momento

### Requirement: Número animado
La librería SHALL exportar `AnimatedNumber`, que pinta `value` con `format` (una función u opciones de `Intl.NumberFormat`) y, cuando cambia, pasa por los valores intermedios en 260 ms. Un valor nuevo a mitad SHALL partir del que se ve. Un lector de pantalla SHALL encontrar solo el valor final.

#### Scenario: Cambiar de periodo
- **WHEN** el valor de un `MetricCard` es un `AnimatedNumber` que pasa de 184,60 a 1.246,35 euros
- **THEN** la cifra sube hasta «1.246,35 €» y en ningún momento un lector encuentra un valor intermedio

#### Scenario: Página de servidor
- **WHEN** una página de servidor de Next.js pinta `AnimatedNumber` con `format={{ style: "currency", currency: "EUR" }}`
- **THEN** el HTML ya lleva la cifra final, sin errores de hidratación

### Requirement: Movimiento sin saltos ni esperas
Las animaciones de los componentes SHALL terminar sin saltos en todos sus tamaños, SHALL poder interrumpirse y no SHALL arrancar al cargar la página. Con movimiento reducido, cada cambio SHALL ser inmediato y completo.

#### Scenario: Todos los tamaños
- **WHEN** el e2e de movimiento registra cada fotograma de cada componente, tamaño y variante, con ratón y con toque
- **THEN** nada cambia de sitio, tamaño u opacidad de golpe al terminar

#### Scenario: Movimiento reducido
- **WHEN** con `prefers-reduced-motion: reduce` se cierra un `Modal`, se elige otra pestaña o cambia un `AnimatedNumber`
- **THEN** el estado final se ve al momento y no queda nada a medio cerrar

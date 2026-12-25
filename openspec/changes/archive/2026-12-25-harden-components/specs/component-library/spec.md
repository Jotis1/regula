## ADDED Requirements

### Requirement: Datos casi cero en las gráficas
`BarChart` y `LineChart` SHALL pintar como si fueran cero unos datos tan pequeños que no dan una escala.

#### Scenario: Casi cero de los dos signos
- **WHEN** `BarChart` recibe `5e-324` y `-5e-324`
- **THEN** se pinta sin errores

### Requirement: Resaltado que no bloquea
`CodeSnippet` SHALL pintar en un tiempo proporcional al tamaño del código, también si trae comentarios o cadenas sin cerrar.

#### Scenario: Texto preparado para bloquear
- **WHEN** se pinta `CodeSnippet` con 200 KB de `/*` sin ningún cierre
- **THEN** el resaltado tarda menos de 200 ms

### Requirement: Correo fuera de la dirección
`SubscribeCard` no SHALL poner el correo en la dirección de la página, tampoco si se envía antes de que cargue JavaScript.

#### Scenario: Envío sin JavaScript
- **WHEN** alguien envía el formulario sin JavaScript
- **THEN** la dirección no lleva el correo

### Requirement: Evento desconocido en el directo
`StreamEvents` SHALL pintar un evento de un tipo que no conoce con el icono y el texto de reserva.

#### Scenario: Tipo nuevo
- **WHEN** `StreamEvents` recibe un evento con un `type` que no está en su lista
- **THEN** pinta la fila y las demás siguen bien

## MODIFIED Requirements

### Requirement: Gráficas con la paleta de series
LineChart, BarChart, PieChart, RadarChart y ActivityGauge SHALL asignar por defecto, en este orden, `utility-brand-600`, `utility-pink-500`, `utility-sky-500`, `utility-orange-500` y `utility-purple-400`, y SHALL mostrar leyenda por defecto cuando haya dos series o más. ActivityGauge SHALL mostrarla solo si se pide. El `color` de una serie o de una porción SHALL usarse solo como color: no SHALL cargar nada de fuera ni añadir otros estilos, y si lo intenta SHALL usarse el de la paleta.

#### Scenario: Tres series
- **WHEN** se pinta un `LineChart` con tres series sin `legend`
- **THEN** las líneas usan los tres primeros colores de la paleta y aparece la leyenda

#### Scenario: Una sola serie
- **WHEN** se pinta un `BarChart` con una serie sin `legend`
- **THEN** no aparece la leyenda

#### Scenario: Daltonismo
- **WHEN** se simula protanopia o deuteranopia sobre dos colores vecinos de la paleta, o sobre el último y el primero, en claro y en oscuro
- **THEN** su diferencia es de 8 o más (ΔE en OKLab × 100)

#### Scenario: Color propio
- **WHEN** una serie trae `color`
- **THEN** se pinta con ese color y las demás conservan el de su posición

#### Scenario: Color que no es un color
- **WHEN** una serie trae `color="url(https://example.com/x.png)"` o `color="red;position:fixed"`, en el navegador o en el servidor
- **THEN** se pinta con el color de su posición, sin peticiones ni estilos de más

### Requirement: Tamaños del reproductor de vídeo
`VideoPlayer` SHALL ofrecer los tamaños `sm`, `md` y `lg` del Figma, que cambian los controles y la barra de acciones. El póster SHALL ser solo una imagen: su dirección no SHALL poder añadir estilos.

#### Scenario: Reproductor pequeño
- **WHEN** se pinta `VideoPlayer` con `size="sm"`
- **THEN** la barra de acciones y sus botones son los de `sm` del Figma

#### Scenario: Póster con caracteres de CSS
- **WHEN** `poster` trae paréntesis y punto y coma y se pinta en el servidor
- **THEN** el HTML no lleva más estilos que los del componente

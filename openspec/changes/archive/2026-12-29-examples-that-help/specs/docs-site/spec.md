## MODIFIED Requirements

### Requirement: Controles del playground
El ejemplo interactivo SHALL tener un control para cada prop que cambia lo que se ve, estados incluidos (`disabled`, `error`, `loading`): un selector, un interruptor, un campo numérico con sus límites, un selector de icono o, si recibe contenido (nodos, listas u objetos), un selector de valores preparados. Una prop que no cambia nada a la vista, como un nombre para lectores de pantalla, MUST NOT tener control, y tampoco las controladas, de callback o internas.

#### Scenario: Prop numérica
- **WHEN** en el ejemplo de `ProgressBar` se escribe 75 en `value`
- **THEN** la barra se pinta al 75 % y el código muestra `value={75}`

#### Scenario: Elegir un icono
- **WHEN** en el ejemplo de `Button` se elige el icono `Plus` en `iconLeading`
- **THEN** el botón muestra ese icono y el código muestra `iconLeading={Plus}` con `import { Plus } from "@untitledui/icons"`

#### Scenario: Contenido preparado
- **WHEN** en el ejemplo de `Badge` se elige un avatar en `avatar`
- **THEN** la insignia lo muestra y el código incluye el JSX equivalente

#### Scenario: Estado
- **WHEN** en el ejemplo de `Input` se activa `disabled`
- **THEN** el campo se pinta deshabilitado y el código muestra `disabled`

#### Scenario: Prop que no se ve
- **WHEN** se abre el ejemplo de `ActivityGauge`
- **THEN** no hay control de `aria-label`, y la tabla de props sí lo tiene

#### Scenario: Pieza opcional
- **WHEN** en el ejemplo de `HeaderNav` se elige un buscador en `search`
- **THEN** la cabecera lo enseña y el código lo incluye

### Requirement: Atajos del playground
El ejemplo interactivo SHALL ofrecer atajos solo para casos reales que juntan dos o más props, en un único desplegable, nunca como fila de botones. Sin ninguno, MUST NOT haber desplegable. Un atajo pone esas props de una vez, sobre los valores por defecto, y queda elegido mientras no cambien. Todo lo que pone SHALL poder alcanzarse también con los controles, igual que cada tipo del Figma.

#### Scenario: Atajo de un tipo del Figma
- **WHEN** un tipo del Figma de `Input` cambia una sola prop
- **THEN** no tiene atajo y se alcanza con el control de esa prop

#### Scenario: Atajo de un caso real
- **WHEN** en el ejemplo de `HeaderNav` se elige el atajo de una cabecera con menús y tarjeta destacada
- **THEN** se ve ese menú abierto, los controles reflejan las props que puso y el desplegable lo muestra elegido

#### Scenario: Atajo que repite un control
- **WHEN** alguien añade un atajo que cambia una sola prop
- **THEN** un test falla y dice cuál

#### Scenario: Componente sin atajos
- **WHEN** se abre el ejemplo de un componente sin ningún caso que junte varias props
- **THEN** no hay desplegable de atajos

### Requirement: Ancho del ejemplo interactivo
El ejemplo interactivo SHALL dar al componente todo el ancho del lienzo, y el que se ajusta a su contenido SHALL quedar centrado. Un componente de página, como `HeaderNav` o `Footer`, SHALL tener el lienzo a todo el ancho del ejemplo y verse en su versión de escritorio o en la de móvil, a elegir. La de escritorio SHALL pintarse a su ancho real y encogerse para caber.

#### Scenario: Componente que ocupa su contenedor
- **WHEN** se abre la página de `ProgressBar`, `VideoPlayer` o `PhoneMockup`
- **THEN** el componente se ve entero y ocupa el ancho del lienzo, hasta su máximo

#### Scenario: Componente pequeño
- **WHEN** se abre la página de `Badge`
- **THEN** la insignia mide lo de siempre y sale centrada

#### Scenario: Componente nuevo
- **WHEN** se añade al catálogo un componente que se queda sin ancho o se sale del lienzo en su ejemplo
- **THEN** un test falla y dice cuál

#### Scenario: Cabecera en escritorio
- **WHEN** se abre el ejemplo de `HeaderNav` en una pantalla de 1440 px
- **THEN** se ven sus secciones y sus acciones, no el botón del menú móvil

## ADDED Requirements

### Requirement: Ampliar el ejemplo interactivo
El ejemplo interactivo SHALL poder ocupar toda la ventana, con sus controles y los cambios ya hechos. Escape o su botón de cerrar SHALL devolverlo a su sitio, con el foco en el botón que lo amplió. Lo que se abre desde el componente, como un menú, SHALL verse entero en los dos tamaños.

#### Scenario: Ampliar y volver
- **WHEN** se cambia una prop, se pulsa «Ampliar» y después Escape
- **THEN** el ejemplo ocupa la ventana y vuelve a su sitio sin perder el cambio

#### Scenario: Ocultar los controles
- **WHEN** en un ordenador se amplía el ejemplo de `HeaderNav` y se pulsa «Ocultar controles»
- **THEN** el componente ocupa todo el ancho de la ventana, y «Mostrar controles» los devuelve

#### Scenario: Componente pequeño ampliado
- **WHEN** en un ordenador se amplía el ejemplo de `Input`
- **THEN** el campo no se estira por toda la ventana y sale centrado en los dos sentidos

#### Scenario: Con animación
- **WHEN** se pulsa «Ampliar»
- **THEN** el ejemplo crece desde su sitio en 300 ms como mucho, el componente va de un sitio a otro sin saltos y los controles aparecen poco a poco
- **THEN** con movimiento reducido cambia al momento

#### Scenario: Menú abierto
- **WHEN** en el ejemplo de `HeaderNav` se abre un menú grande
- **THEN** se ve entero, sin que el borde del lienzo lo corte

### Requirement: Aviso de que el ejemplo se ve encogido
Cuando un componente se pinta por debajo de su tamaño real, el ejemplo interactivo SHALL avisarlo junto al lienzo, con el porcentaje al que se ve y una acción para ampliarlo. Sin encoger MUST NOT haber aviso.

#### Scenario: Cabecera encogida
- **WHEN** se abre el ejemplo de `HeaderNav` en escritorio y su lienzo mide menos que su ancho real
- **THEN** un aviso dice a qué porcentaje se ve y ofrece ampliarlo

#### Scenario: A su tamaño
- **WHEN** se abre el ejemplo de `Badge`, o se elige la versión de móvil de `HeaderNav` y cabe entera
- **THEN** no hay aviso

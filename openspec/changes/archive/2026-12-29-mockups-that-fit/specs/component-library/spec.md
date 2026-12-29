## MODIFIED Requirements

### Requirement: Vista previa encogida
`ScaledPreview` SHALL pintar su contenido a un ancho real dado y encogerlo para que quepa en una caja de ancho y alto dados, sin desbordarla. Sin caja, SHALL llenar su contenedor y encogerse con él, sin JavaScript. Con una escala explícita SHALL usar esa; sin ella, la mayor que cabe sin pasar de 1: encoge, no amplía.

#### Scenario: Cabe sin escala dada
- **WHEN** un `ScaledPreview` con ancho real de 1920 y caja de 360×202 pinta una escena
- **THEN** la caja mide 360×202, el contenido se encoge a 0,1875 y nada sale de la caja

#### Scenario: No amplía
- **WHEN** un `ScaledPreview` de ancho real 200 se pinta en una caja de 360×100
- **THEN** el contenido se pinta a escala 1, sin ampliarlo

#### Scenario: Escala dada
- **WHEN** se le pasa `scale={0.5}` con ancho real de 400 y caja de 300×120
- **THEN** el contenido se pinta a 400 de ancho encogido a la mitad y lo que no cabe queda recortado por la caja

#### Scenario: Dentro de una maqueta en el móvil
- **WHEN** un `ScaledPreview` de ancho real 1200 y sin caja va dentro de un `ScreenMockup` a 390 px
- **THEN** el contenido ocupa el ancho de la pantalla y no se corta por la derecha

## ADDED Requirements

### Requirement: Maquetas que no se mueven por dentro
La pantalla de `ScreenMockup`, `LaptopMockup` y `PhoneMockup` no SHALL desplazarse al recorrer su contenido con el teclado. Las tres SHALL admitir una captura para el tema oscuro y elegir cuándo se descarga.

#### Scenario: Tab en un formulario más alto que la pantalla
- **WHEN** el foco llega a un botón que queda fuera de la pantalla de la maqueta
- **THEN** el dibujo no se mueve

#### Scenario: Página en oscuro
- **WHEN** se pinta con `src` y `srcDark` en tema oscuro
- **THEN** se ve la captura oscura, y un lector de pantalla encuentra una sola imagen

### Requirement: Fondos que llenan su contenedor
Sin medidas dadas, las cuadrículas y los puntos de `BackgroundPattern` SHALL llegar a los cuatro bordes de su contenedor. Ningún patrón SHALL ocupar más de 20 KB de HTML con sus valores por defecto. Cualquier `seed` SHALL dar un reparto que se vea.

#### Scenario: Pantalla ancha
- **WHEN** se pinta `grid` con `mask="none"` en una sección de 2560 px
- **THEN** la cuadrícula llega a los dos lados

#### Scenario: Semilla cero
- **WHEN** se pinta `grid-check` con `seed={0}`
- **THEN** las casillas salen repartidas, no todas en la misma

### Requirement: Tarjeta de crédito que cabe y se imprime
`CreditCard` SHALL encogerse si su contenedor es más estrecho que ella y SHALL imprimirse con sus colores. El número SHALL ir en una línea en todos los temas, y el nombre de la empresa SHALL leerse sobre su fondo sin pisar la banda.

#### Scenario: Móvil estrecho
- **WHEN** se pinta en una página de 320 px con 16 px de margen
- **THEN** la página no se desplaza de lado

#### Scenario: Impresa
- **WHEN** se imprime sin gráficos de fondo
- **THEN** la tarjeta conserva su fondo

### Requirement: Marco de navegador en una columna estrecha
`BrowserFrame` SHALL esconder los botones de su barra según su propio ancho, no el de la pantalla, para que la dirección se lea. En `ExampleCard`, una palabra larga de la leyenda SHALL partirse.

#### Scenario: Columna de 292 px
- **WHEN** un `BrowserFrame` de 292 px con `url="jotis.me"` está en una pantalla de 1280 px
- **THEN** se lee «jotis.me» entero

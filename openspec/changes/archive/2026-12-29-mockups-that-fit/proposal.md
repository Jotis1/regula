# Maquetas y fondos que caben

## Why

En el repaso del grupo Fondos y maquetas, el contenido de las maquetas se recorta en el móvil en lugar de encogerse, el fondo `tech-grid` mete 200 KB de HTML en la página y las cuadrículas se quedan cortas en una pantalla ancha. `CreditCard` no se lee impresa. Además, la norma BKG-003 prohíbe las capturas dentro de una maqueta, y las fichas de tres maquetas las recomiendan.

## What Changes

**`ScaledPreview`**
- `box` pasa a ser opcional. Sin ella, la vista previa llena su contenedor y se encoge con él, sin JavaScript.

**`ScreenMockup`, `LaptopMockup` y `PhoneMockup`**
- Tab ya no desplaza el dibujo por dentro.
- `srcDark`: la captura del tema oscuro.
- `loading`: para no descargar una captura hasta que haga falta.

**`BackgroundPattern`**
- Sin `width` ni `height`, `grid`, `grid-dot`, `grid-check` y `tech-grid` llenan su contenedor, mida lo que mida.
- `tech-grid` pasa de 200 KB a unos pocos: repite un trozo en lugar de dibujar cada punto. El reparto de los puntos cambia un poco.
- Cualquier `seed` vale, también 0.

**`CreditCard`**
- Se imprime con sus colores.
- Se encoge si no cabe en 316 px.
- En los temas con banda vertical, el número no salta de línea y el nombre de la empresa no pisa la banda.
- En `gradient-strip`, el nombre de la empresa se lee sobre la banda clara.

**`BrowserFrame`**
- En una columna estrecha esconde los botones y deja sitio a la dirección, sea cual sea la pantalla.

**`ExampleCard`**
- Una palabra larga de la leyenda se parte.

**Norma BKG-003**
- `ScreenMockup`, `LaptopMockup` y `PhoneMockup` admiten una captura. Si la página tiene los dos temas, la captura también.
- Dentro de `BrowserFrame` siguen yendo componentes reales.

## Capabilities

### Modified Capabilities

- `component-library`: `ScaledPreview`, las tres maquetas, `BackgroundPattern`, `CreditCard`, `BrowserFrame` y `ExampleCard`.
- `engineering-standards`: la norma BKG-003.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe nada. Cambia el dibujo de `tech-grid`.
- `apps/docs`: norma, fichas, ejemplos sin `box`, capturas y tests.

## Fuera de este cambio

- Contenido que se pueda usar dentro de una maqueta de dispositivo. Para eso está `BrowserFrame`, que se desplaza.
- `srcSet`, `sizes`, `id` o `style` en las maquetas. Para una imagen con varios tamaños se pasa como contenido.
- Un color propio para el dibujo de `BackgroundPattern`.

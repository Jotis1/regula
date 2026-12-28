---
"@jotis-me/react": minor
---

Las maquetas encogen lo que llevan dentro en lugar de recortarlo, y los fondos llegan a los bordes de cualquier contenedor.

- `ScaledPreview`: `box` es opcional. Sin ella, llena su contenedor y se encoge con él, sin JavaScript.
- `ScreenMockup`, `LaptopMockup` y `PhoneMockup`: `srcDark`, la captura del tema oscuro, y `loading`. Tab ya no desplaza el dibujo por dentro.
- `BackgroundPattern`: sin `width` ni `height`, las rejillas y los puntos llenan su contenedor. `tech-grid` baja de 200 KB a unos 5 y reparte sus puntos de otra forma. Cualquier `seed` vale, también 0.
- `CreditCard`: se imprime con sus colores y se encoge si no cabe. En los temas con banda vertical, el número va en una línea y la empresa no pisa la banda. En `gradient-strip`, la empresa va en oscuro.
- `BrowserFrame`: esconde los botones de su barra según su propio ancho, no el de la pantalla.
- `ExampleCard`: una palabra larga de la leyenda se parte.

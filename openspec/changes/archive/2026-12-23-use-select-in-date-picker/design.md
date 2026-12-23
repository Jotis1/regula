# Design

## Context

`improve-date-picker` eligió desplegables nativos (D6) por la rueda del móvil. Se ha probado la alternativa con un prototipo fuera del repo, en Chromium, Firefox y WebKit, y en un Pixel y un iPhone emulados: se busca, se elige y se envía la fecha, y Escape cierra solo la lista.

El `Select` con buscador no cabe tal cual en la cabecera: la lupa corta el año y la lista es tan estrecha que pone «1…».

## Goals / Non-Goals

**Goals:**
- Que mes y año se vean y se usen como el resto de listas de Regula.

**Non-Goals:**
- Un buscador para los meses: son doce, el máximo que la ficha de `Select` pide sin buscador.

## Decisions

### D1. Las piezas internas de `Select`, no el componente
`OptionSelect` y `OptionCombobox` ya son lo que pinta `Select`. El buscador gana una opción interna para ir sin lupa y un ancho mínimo de lista de 112 px. Ninguna es pública.

### D2. Sustituye a D6 de `improve-date-picker`
En el móvil, el año abre el teclado en vez de la rueda. Buscar entre cien años es más rápido que girarla.

### D3. El valor es el año, no su posición
React Aria da a cada año su posición en la lista, que se centra en el año a la vista: el elegido es siempre el mismo número y el buscador no se cerraba. Se pasa el año.

### D4. La lista mide 288 px como mucho
Era el límite escrito en `Select`, pero React Aria lo pisaba y una lista larga llenaba la pantalla. Se pone con su propia prop, así que también se arregla en `Select`.

## Risks / Trade-offs

- [`DatePicker` pesa más: de 74 a 114 kB si la app no usa `Select`] → Con `Select` ya en la app, la diferencia es de unos 12 kB. Se suben los límites con su motivo.
- [El teclado del móvil puede tapar la lista] → Se prueba en un móvil con la vista previa antes de fusionar.

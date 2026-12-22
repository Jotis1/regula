# Design

## Context

`tokens.css` lleva cada token con su valor en hexadecimal. Los de marca usan once tonos: los diez de `utility-brand-*` en claro y el más oscuro, que en oscuro es `utility-brand-50`. No hay una variable por tono que se pueda sustituir.

## Decisions

### D1. Una función, no una lista de variables

`brandCss(color)` recorre los tokens de color y de sombra, y escribe los que usan alguno de los once tonos con el tono nuevo. Así entran también los que no llevan «brand» en el nombre (`focus-ring`, `slider-handle-bg`, `toggle-slim-border_pressed`), y un token nuevo entra solo. Se quedan fuera los `utility-indigo-*`, que son el color índigo y no la marca.

Se puede usar al construir, escribiendo un fichero CSS, o en cada petición, si cada cliente tiene su color.

### D2. La escala

Se calcula en OKLCH, donde la luminosidad es la que se percibe:

- **El tono 600** (el de los botones) es el color del cliente. Si el texto blanco no llega a 4,5:1 encima, se oscurece lo justo para llegar.
- **Los demás** guardan la separación de luminosidad y de intensidad de la escala índigo respecto a su 600, con el matiz del cliente.
- **Un color casi negro** dejaría los tonos claros demasiado oscuros para el modo oscuro. Para calcularlos se usa una luminosidad mínima.

### D3. Lo que se garantiza

Un test comprueba, con colores difíciles (amarillo, naranja, cian, negro, blanco), 4,5:1 en el texto y 3:1 en el foco y los iconos, en claro y en oscuro.

### D4. Orden de las hojas

El CSS repite el selector (`:root:root`, `.dark-mode.dark-mode`, `.light-mode.light-mode`) para mandar sobre `tokens.css` aunque se cargue antes. En Next no siempre se controla ese orden.

### D5. Entrada validada

El color puede venir de una base de datos y acabar en un `<style>`. Solo se acepta `#rgb` o `#rrggbb`: cualquier otra cosa lanza un error. En la salida solo hay colores calculados, nunca el texto recibido.

## Risks / Trade-offs

- **El color exacto no siempre se conserva:** con un amarillo, los botones salen ocres, porque llevan texto blanco. La guía lo dice.
- **Lo que no cambia:** `CreditCard`, los iconos de app y las ilustraciones tienen sus colores propios.

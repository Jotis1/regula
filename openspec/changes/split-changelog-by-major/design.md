# Diseño

**D1. Una página por versión mayor y no un filtro.** Un filtro esconde lo que sobra, pero la página lo carga igual. Con páginas aparte cada una pesa lo suyo y se puede compartir.

**D2. La actual vive en `/changelog/`.** Su dirección no cambia con el tiempo. Cuando deja de ser la última, pasa a la suya: el día de la 1.0.0-beta.1, la 0.x queda en `/changelog/0.x/`.

**D3. Los enlaces antiguos se resuelven en el navegador.** Lo que va tras `#` no llega al servidor, así que no hay redirección posible. Un script corto mira si la versión pedida es de otra mayor y va a su página. Sin JavaScript se ve la versión actual, con el desplegable a mano.

**D4. Una beta es de su versión mayor.** `1.0.0-beta.1` va en 1.x.

**D5. El desplegable es el `Dropdown` del paquete.** Sus opciones no son enlaces, así que al elegir una se va a su página, y la actual lleva el check. Darle enlaces sería ampliar el componente solo para esto.

**D6. Se prueba con versiones inventadas.** Hoy solo hay una mayor. Los tests reparten una lista con 0.x, una beta y 1.x.

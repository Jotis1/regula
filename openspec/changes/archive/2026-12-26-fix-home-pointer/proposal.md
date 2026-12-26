# El puntero de la portada pulsa lo que cambia

## Why

El puntero de muestra de la portada no siempre coincide con lo que pasa:

- **Pulsa otro control.** En la tarjeta de los botones se pone sobre «Cancelar» y carga «Guardar». En la de las casillas se pone sobre «Recordarme» y se marca «Factura en PDF». El código coge el primer control de la tarjeta y no el señalado.
- **No cae en el mando del deslizador.** Apunta al `input` invisible y no al mando que se ve.
- **La punta está corrida.** El dibujo del cursor tiene un margen de 8 px a la izquierda y 7 arriba, así que la punta queda por debajo y a la derecha del punto elegido.
- **Pulsa cosas que no se pulsan:** una barra de progreso, una meta de seguidores, una alerta y una etiqueta de estado.

## What Changes

- La punta del cursor cae en el centro del control que cambia, y en el deslizador lo acompaña mientras se mueve.
- El puntero solo visita lo que se puede usar. Lo demás cambia como resultado de una acción, y su tarjeta se enfoca a la vez:
  - al encender «Avisos por correo» aparece la alerta;
  - al terminar de guardar, «Alquiler» pasa de «Pendiente» a «Pagado».
- Sale una pieza del directo, la meta de seguidores, y entra una gráfica de barras: el puntero elige una barra y las demás se atenúan. La alerta se queda como única pieza del directo.
- Sale la barra de progreso y entra un campo numérico: el puntero pulsa «+» y la cifra sube.
- En el móvil, la columna cambia las mismas dos tarjetas.

## Capabilities

### Modified Capabilities

- `docs-site`: el puntero pulsa el control que cambia, y basta con una pieza del directo.

## Impact

- `apps/docs/src/components/home/` y sus pruebas. Solo cambia la web: sin versión nueva.
- La gráfica añade código a la portada. Se mide antes y después, y Lighthouse tiene que seguir en verde.

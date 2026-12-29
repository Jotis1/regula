# Diseño

## D1. Dónde van los avisos con un panel abierto

La región sigue abajo a la derecha y sube por encima del pie del `Modal` o `Slideout` abierto. Arriba taparían el título y la X, que en un `Slideout` están justo ahí. A la izquierda, en un móvil no hay sitio. El pie dice su alto en una variable CSS y la región la usa. Si la capa no tiene pie, los avisos no se mueven.

## D2. Cuánto dura un aviso con botón

10 s, frente a los 6 de los demás. El tiempo se para con el ratón encima o el foco dentro, como ahora. `autoClose` manda siempre: hoy se ignora si hay `actions`. Con `autoClose={false}` se queda.

## D3. Escape en `MultiSelect`

React Aria corta los eventos de teclado de un botón con `onKeyDown` propio. El de `MultiSelect` solo mira la flecha abajo y se traga las demás teclas: hay que dejarlas pasar con `continuePropagation()`. Se revisan los otros `onKeyDown` sobre piezas de React Aria.

## D4. `NumberInput`

El campo enseña siempre el valor que recibe, aunque no caiga en un paso. Los botones llevan al siguiente. El ancho mínimo sale del `<input>`, y se quita donde nace.

## D5. `Table` en estrecho

`narrow` en cada columna: `"hide"` la esconde y `"below"` pone su valor bajo el texto de la primera. Se decide por el ancho de la tabla, no de la ventana. Una columna que se puede ordenar pierde su botón de orden en estrecho: la ficha lo dice. Sin `narrow`, la tabla se desplaza como hoy. `wrap` deja partir el texto de una columna.

## D6. Nombre de los campos de `FilterBar`

Cada campo va en un grupo con su etiqueta, que se anuncia antes que el control. Vale para cualquier control, también uno de la app.

## Riesgos

- El alto del pie cambia si sus botones pasan a dos líneas: se mide, no se escribe.
- `headingLevel` en `Table` no cambia el valor por defecto, así que quien no lo ponga sigue con `h3`.

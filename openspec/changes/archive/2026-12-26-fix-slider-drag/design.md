# Design

## Context

`Slider` usa el de React Aria, que calcula el valor con el ancho de `SliderTrack`. Aquí la pista ocupa todo el ancho y el mando, de 24 px, se dibuja metido 12 px en cada extremo para no salirse. Son dos recorridos distintos, y de ahí el 97.

## Decisions

### D1. La pista de React Aria mide lo que recorre el mando

`SliderTrack` deja 12 px a cada lado, y la línea que se ve los recupera. Así el dibujo y el cálculo son el mismo, y el mando vuelve al estilo que trae React Aria: se borra el `calc` propio. Corregir el valor en `onChange` se descartó, porque habría que rehacer también el paso y los límites.

### D2. La zona que responde es un pseudoelemento de la pista

De 24 px de alto y todo el ancho de la línea. Es la medida mínima de `ACC-007` y la del mando. No cambia el alto del componente.

### D3. Cambiar `range` monta el slider de nuevo

Con una `key` por modo. El estado de React Aria guarda uno o dos valores según empezó, y no sabe pasar de uno a otro. Se pierde el valor sin controlar, que tampoco tendría sentido en el otro modo. Controlado, manda `value`.

## Risks / Trade-offs

- [La zona de 24 px asoma 8 px por encima y por debajo de la línea] → Es lo que ya ocupa el mando.
- [Cambian los números que salen al arrastrar] → Pasan a coincidir con lo que se ve.

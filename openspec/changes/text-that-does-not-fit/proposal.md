# Qué hacer con un texto que no cabe, y qué puede deslizarse

## Why

`LOC-006` pide que un texto más largo no se corte, pero ninguna norma dice qué hacer cuando de verdad no cabe. Cada componente y cada app lo resuelve a su manera: unos cortan, otros se salen de la caja y otros quitan el texto.

`STA-006` dice que lo que sigue al puntero no se anima. Al probar las gráficas (PR 174), la persona dueña del repo pidió que el fondo y la burbuja se deslicen de un dato a otro, y funciona: no van tarde, porque saltan entre sitios fijos y el valor cambia al momento. La norma no distingue ese caso.

## What Changes

- Norma nueva `TYP-008`: un texto que no cabe pasa a otra línea; si una palabra sola no cabe, se parte con guion; y solo si tampoco así, se corta con «…», nunca en seco, y se puede leer entero en otro sitio. Cifras, correos, enlaces y código no llevan guion.
- `STA-006` cambia una frase: lo que sigue al puntero libre no se anima, y lo que salta de un dato a otro puede deslizarse en 160 ms como mucho.

## Capabilities

### Modified Capabilities

- `engineering-standards`: el área de tipografía gana `TYP-008`, y `STA-006` separa seguir al puntero de saltar entre datos.

## Impact

- `apps/docs`: las normas en `typography.yaml` y `states.yaml`. Llegan solas a la web, a `/standards.json` y al MCP.
- Los componentes no cambian en esta PR. Los que ya cortan texto lo hacen con «…», pero no todos dejan leerlo entero: se revisan todos, y los que no cumplan se arreglan en su propio cambio, antes de publicar la 0.24.0.

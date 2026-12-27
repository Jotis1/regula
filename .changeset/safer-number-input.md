---
"@jotis-me/react": minor
---

`NumberInput` guarda el número que se escribe.

- Un punto que no puede ser de miles cuenta como decimal: `12.50` es 12,5, y no 1250. `1.500` sigue siendo mil quinientos.
- Con un `formatOptions` de divisa, de porcentaje o con decimales, y sin `step`, los decimales se conservan. Antes se redondeaba a un número entero. Si contabas con ese redondeo, pon `step={1}`.
- La rueda del ratón ya no cambia el valor.

# El aviso de versión nueva se queda

## Why

La portada anuncia la última versión durante 10 días. Quien vuelve a los seis meses no ve qué ha cambiado, que es justo cuando más le sirve. Quien ya lo sabe, lo ignora sin que le estorbe.

## What Changes

- **El aviso se ve siempre,** con la última versión que trae novedades. Solo lo cambia la siguiente.
- **Dice la versión en vez de «Nuevo»:** «0.28.0 | Qué trae esta versión». «Nuevo» dejaría de ser verdad con el tiempo.
- **Sigue siendo `BadgeGroup`,** que es la pieza para anunciar algo encima de un título.
- **Desaparece el script que contaba los días.** El aviso va en el HTML, sin JavaScript.

## Capabilities

### Modified Capabilities

- `docs-site`: «Aviso de versión en la portada».

## Impact

- Solo la portada de la web. Ni los paquetes ni el MCP cambian.

## Out of scope

- Un `Banner` en toda la web para algo grande, como la beta o la 1.0. Se decide cuando llegue.

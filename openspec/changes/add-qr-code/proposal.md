# Proposal

## Why

Un código QR hace falta para activar el segundo factor, compartir un enlace del directo o pasar algo al móvil. Hoy cada app tendría que traer su propia librería y decidir por su cuenta el margen y el contraste, que es lo que hace que un QR no se lea.

## What Changes

- `QRCode`: un código QR en SVG a partir de un texto o un enlace, con un icono opcional en el centro.

Fuera de este cambio: leer códigos con la cámara y los códigos con formas o degradados, que se leen peor.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: `QRCode`.

## Impact

`@jotis-me/react` gana una dependencia pequeña, `uqr` (MIT, sin dependencias propias). Solo la carga quien usa `QRCode`. No rompe nada. El código se genera en la propia página: el texto no se envía a ningún sitio.

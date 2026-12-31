# Los textos de todos los componentes siguen el idioma de la app

## Why

`RegulaMessages` pone la app en otro idioma, pero 42 componentes no le hacen caso y siguen en español: `Alert`, `Spinner`, `SocialButton`, `Breadcrumbs`, `Message`, los del directo... Son los que también se pintan en el servidor. Hoy una app en inglés tiene que pasar `labels` en cada uso, y si se olvida uno, nadie avisa. Se ve en la propia web de Regula: en `/en/`, un ejemplo de `SocialButton` dice «Entrar con Google».

## What Changes

- **Los 42 componentes leen `RegulaMessages`**, también cuando los pinta un Server Component de Next.
- **Las cifras de los componentes del directo** toman el `locale` del catálogo si no se les pasa el suyo.
- **No cambia quién manda**: primero `labels` o la prop, luego el `RegulaMessages` más cercano y, al final, el español. Una app en español no nota nada.
- **Un test recorre todos los componentes** y falla si alguno escribe un texto que no sale del proveedor.
- **La ficha de `RegulaMessages`** pierde la lista de «Los que no lo ven», en los dos idiomas.

**Cambia lo que se ve** en una app que ya use `RegulaMessages`: esos componentes pasan de español al idioma del catálogo. Es lo que se busca, pero va contado en el historial.

## Capabilities

### Modified Capabilities

- `component-library`

## Impact

- `packages/react`: los 42 componentes, `internal/chat-line.tsx` y una pieza interna nueva. Ninguna prop nueva.
- En Next, estos textos pasan a ser piezas de cliente. El catálogo español no viaja al navegador por ellos: solo la frase que toca.
- La web en inglés queda sin esos restos de español.
- Sale en la siguiente versión, con su changeset en los dos idiomas.

## Out of scope

- **Un catálogo en un tercer idioma.** Siguen siendo español e inglés.
- **Pasar un catálogo con funciones desde un Server Component.** React no lo permite. Se sigue poniendo en un componente propio con `"use client"`, como ya dice la ficha.
- **Las frases de los eventos** de `StreamAlert` y `StreamEvents` («Raid entrante»). Están en otro catálogo, `streamEventsEn`, para que no pesen en quien no las usa, y se pasan con `labels`. Sus cifras sí siguen el idioma.
- **Compartir el idioma entre islas de Astro.** Cada isla es una app de React aparte: se envuelve lo de dentro de cada una, como ahora.

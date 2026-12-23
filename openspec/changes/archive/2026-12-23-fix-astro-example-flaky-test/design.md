# Design

## Context

Astro quita el atributo `ssr` de `<astro-island>` cuando la isla se hidrata. Los tests de la web ya esperan a eso, con más comprobaciones, en `apps/docs/e2e/fixtures.ts`.

## Goals / Non-Goals

**Goals:**
- Que un equipo lento no pierda el clic.

**Non-Goals:**
- Compartir los `fixtures` de la web: el ejemplo es un proyecto aparte que enseña cómo se usa Regula, y allí basta con una línea.
- Subir los tiempos de espera o los reintentos: el clic ya se ha perdido.

## Decisions

### D1. Esperar a la isla del propio botón
Antes de pulsar, el test espera a que la `astro-island` que contiene el grupo no tenga `ssr`. Una función corta en el mismo archivo sirve a los dos tests.

## Risks / Trade-offs

- [`ssr` se quita al empezar a hidratar y React puede tardar algo más] → La comprobación retrasa el JavaScript a propósito y repite el test muchas veces.

# Design

## Context

Ver `proposal.md` para el motivo. Lo que ya existe: `STK-007` (PR semanal de Dependabot, menores agrupadas y mayores sueltas), `SEC-001` y `SEC-002` (auditoría y excepciones con caducidad), `SEC-003` (actualizaciones de seguridad activadas) y `VER-010` (un rango por dependencia, con la excepción de TypeScript 6).

Comprobado el 2026-12-22: `require("typescript")` de la 7.1.2 solo exporta la versión, así que fallan `react-docgen-typescript` 2.4.0, `@astrojs/check` 0.9.12 (admite `^5 || ^6`) y `dts-bundle-generator` 10 (`<7`). `next build` (16.5.3) pasó con TypeScript 7.1.2 en el CI de la #99, y `tsc --noEmit` del ejemplo pasa en local.

## Goals / Non-Goals

**Goals:** que un agente o una persona sepa, sin preguntar, qué hacer cuando una actualización funciona, cuando rompe algo y cuando es de seguridad.

**Non-Goals:** exigir la última versión el mismo día que sale. El ritmo sigue siendo el semanal de `STK-007`, salvo los avisos graves.

## Decisions

- **D1. Dos normas y no una.** `VER-014` admite excepciones por compatibilidad y `SEC-021` no. Juntas, la excepción de una se leería como válida para la otra. Alternativa descartada: ampliar `STK-007` y `SEC-003`, que tratan de cómo se configura Dependabot.
- **D2. El motivo se escribe donde se retiene la versión.** En `.github/dependabot.yml`, como comentario del `ignore`, porque `package.json` no admite comentarios y es lo que hace que la PR no vuelva a llegar. Si la retención es una convención de la guía, como TypeScript 6, basta la excepción de la norma.
- **D3. Sin plazo en horas.** `SEC-021` dice «en cuanto se conoce, antes que el trabajo en curso». Un plazo fijo no lo comprobaría nadie en un equipo de una persona, y el CI ya bloquea las PR con un aviso alto o crítico.
- **D4. Las dos se comprueban en la revisión.** El CI ya falla con los avisos graves (`SEC-001`). Exigir la última versión en el CI haría fallar PR que no tocan dependencias cada vez que sale algo.
- **D5. `react-docgen-typescript` entra en la excepción.** Hoy la web está cubierta por `@astrojs/check`, pero sin nombrarlo parecería que basta con que `astro check` admita el 7 para subirla.

## Risks / Trade-offs

- [Alguien usa la compatibilidad para quedarse atrás para siempre] → la excepción lleva la condición para retirarla, y se mira en la revisión.
- [Un proyecto de Next con una herramienta que necesite TypeScript 6] → la excepción va por herramienta, así que se añade esa herramienta y no Next.
- [Una mayor de Next deja de admitir el rango del ejemplo] → lo detecta el CI, que construye el ejemplo.

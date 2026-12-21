## ADDED Requirements

### Requirement: Área de SEO: notas de Next
Las normas de SEO SHALL decir cómo se cumplen en Next:
- `SEO-002`: `metadataBase` es el dominio de producción en el código, o una variable con ese valor por defecto, y el canonical de la raíz sin barra final es correcto;
- `SEO-003`: el sitemap es un `app/sitemap.ts` hecho desde una lista de rutas públicas compartida con los metadatos;
- `SEO-007`: una página con su propio `openGraph` parte del común del layout.

Cada nota SHALL llevar un ejemplo de Next.

#### Scenario: Vista previa sin variables
- **WHEN** una app Next toma `metadataBase` de una variable obligatoria del entorno validado y la vista previa no la tiene
- **THEN** incumple `SEO-002`, que lo pone como ejemplo malo

#### Scenario: Tarjeta sin imagen
- **WHEN** una página de Next define `openGraph` con solo su título y su URL
- **THEN** incumple `SEO-007`, porque pierde la imagen del layout

### Requirement: Área de agentes: AGENTS.md de Next
`AGT-001` y `AGT-002` SHALL admitir el bloque que escribe `next dev` entre sus marcadores. En la raíz, junto al resto del `AGENTS.md`. Fuera de la raíz, en un `AGENTS.md` que solo tenga bloques de Next, con un `CLAUDE.md` al lado que contenga solo `@AGENTS.md`. Ningún otro `AGENTS.md` SHALL estar fuera de la raíz.

#### Scenario: App en una subcarpeta
- **WHEN** `apps/web/AGENTS.md` trae solo el bloque de Next y `apps/web/CLAUDE.md` contiene `@AGENTS.md`
- **THEN** cumple las normas

#### Scenario: Instrucciones propias fuera de la raíz
- **WHEN** `apps/web/AGENTS.md` trae, además del bloque de Next, comandos propios
- **THEN** incumple `AGT-001`: las instrucciones viven en el `AGENTS.md` de la raíz

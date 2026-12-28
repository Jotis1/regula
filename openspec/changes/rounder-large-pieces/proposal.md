# Lo grande, más redondo

## Why

El dueño del repo prefiere los botones, los campos y las tarjetas más redondeados, y las casillas como están. La escala de hoy tampoco reparte bien: 6 y 8 px casi no se distinguen, y de 8 a 12 hay un salto. El radio no cambia tamaños ni posiciones, así que ahora sale barato. Después de la beta cambiaría el aspecto de apps que ya lo usan.

## What Changes

| Token | Hoy | Nuevo |
| --- | --- | --- |
| `radius-md` | 6 | 8 |
| `radius-lg` | 8 | 10 |
| `radius-xl` | 12 | 14 |
| `radius-2xl` | 16 | 18 |
| `radius-3xl` | 24 | 26 |

- `radius-xs`, `radius-sm` y `radius-full` no cambian. Las casillas se quedan en 4 y 6 px.
- Los radios escritos a mano que dependen de la escala (`FeaturedIcon`, `FileUpload`, `VerificationCodeInput`, `Tag`, `BadgeGroup`) se ajustan para que sigan encajando.
- La norma de los radios (`LAY-004`) y las fichas pasan a los valores nuevos.

## Capabilities

### Modified Capabilities

- `design-tokens`: los valores de la escala de radios.
- `engineering-standards`: los números de los ejemplos de `LAY-006`.

## Impact

- `@jotis-me/tokens` y `@jotis-me/react`: changeset `minor`. Cambia el aspecto y no la API.
- `rounded-md` a `rounded-3xl` valen lo nuevo también en las apps, porque son los mismos nombres de Tailwind.
- `apps/docs`: norma, fichas, casi todas las capturas y el artefacto de diseño.

## Fuera de este cambio

- Marcos de dispositivos, logos e iconos de app: su forma no sale de la escala.
- La guía original de `reference/`, que no se toca.

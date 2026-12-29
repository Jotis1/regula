# Los huecos que encontró Iter

## Why

Iter pasa de Regula 0.11.1 a 0.21.0 sin tocar código, pero lleva apaños por cosas que le faltan a Regula:

- El texto vacío de `Select` («Elige») tiene un contraste de 4,18 en oscuro, y AA pide 4,5 (`ACC-005`). Iter lo cambia a mano.
- `ACC-003` pide un enlace para saltar al contenido, y no hay componente. Iter y nuestros dos ejemplos lo hacen a mano.
- `Breadcrumbs` tiene un límite de 87 kB, y `PageHeader`, de 88 kB, porque cargan `Dropdown` entero, aunque solo lo usa el cambio de cuenta. Iter usa `PageHeader` en cinco páginas.

## What Changes

- **`text-placeholder` en oscuro** pasa de `#737373` a `#a1a1a1`, el gris de `text-quaternary`: de 4,18 a 7,66. El texto escrito sigue siendo mucho más claro. Deja de ser una excepción de contraste.
- **Componente nuevo `SkipLink`**: oculto hasta que recibe el foco, sin JavaScript.
- **BREAKING: `Breadcrumbs` deja de cargar `Dropdown`.** En lugar de `accounts`, `defaultAccount` y `onAccountChange`, un paso acepta `menu`, donde va el `Dropdown` de cuentas ya montado.

## Capabilities

### Modified Capabilities

- `component-library`: `SkipLink` y `menu` en `Breadcrumbs`.
- `design-tokens`: el contraste de `text-placeholder`.

## Impact

- `packages/tokens` y `packages/react`, con sus changesets y la migración de `Breadcrumbs` escrita.
- Todos los campos vacíos cambian un poco en oscuro: hay que rehacer sus capturas aprobadas.
- Los ejemplos de Next y Astro usan `SkipLink`.

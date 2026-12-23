# Proposal

## Why

Repasando la guía componente a componente, de Button Group a Spotlight, han salido siete fallos y un cambio de aspecto. Los siete se han reproducido en la guía.

## What Changes

- `ButtonGroup`: el borde del grupo se ve entero. Hoy lo tapa el fondo de los botones.
- `TextEditor`: en foco, solo el borde de marca. Hoy suma el anillo.
- `Pager`: en móvil, cada tarjeta mide lo que su contenido. Hoy mide 240 px de alto.
- `FilterBar`: en estrecho, el icono de filtros va centrado. Hoy tiene 8 px a un lado y 16 al otro.
- `Modal`: sin `actions`, deja margen por debajo. Hoy el texto se pega al borde.
- `Spotlight`: el anillo redondeado pasa a marco de selección, como el de Figma: recto, fino, de marca y con un cuadradito blanco en cada esquina. También cambia en la portada.
- Ejemplos de la guía: `Slider` con ancho, `ColorPickerDropdown` sin el control que lo bloquea cerrado, `Modal` con sus botones y `FilterBar` con un botón que abre un panel de filtros.

El IBAN de `CopyValue` es el de ejemplo del formato español: no cambia.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: requisitos de `Spotlight` y `Pager`, y el borde de `ButtonGroup` y el margen de `Modal`.
- `docs-site`: los ejemplos responden como el componente real.

## Impact

- `packages/react`: los seis componentes, sus tests y un changeset `minor`, por el aspecto de `Spotlight`.
- `apps/docs`: ejemplos interactivos, ficha de `Spotlight`, capturas y miniaturas que cambien.
- Sin props nuevas ni cambios en las que hay.

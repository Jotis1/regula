# Una norma para el tamaño de los controles

## Why

Botones, campos y listas tienen los mismos tamaños (`sm` 36 px, `md` 40, `lg` 44), pero ninguna norma dice cuándo va cada uno. Hoy se elige bien por costumbre: `sm` en las barras de filtros y los paneles, `lg` en la portada y en el móvil. Quien llegue nuevo, persona o agente, lo tiene que adivinar.

## What Changes

- Norma nueva `CMP-015`, de nivel «debería», para todos los proyectos: **el tamaño del control lo pone el sitio**.
  - `md` por defecto: formularios, modales y páginas.
  - `sm` donde hay poco sitio o muchos controles: barras de filtros, tablas y paneles laterales.
  - `lg` cuando la pantalla pide una sola cosa: una portada, una entrada o una suscripción. También en las acciones principales del móvil.
  - `xs` y `xl` son solo de los botones: `xs` va dentro de otro componente y `xl`, en una portada.
  - En una misma fila, todos los controles miden lo mismo.
- Un ejemplo visual bien (un campo y un botón del mismo alto) y otro mal (dos alturas en la misma fila).
- Se repasan los componentes y la web, y se corrige la fila que mezcle tamaños.

## Capabilities

### Modified Capabilities

- `engineering-standards`: la guía dice qué tamaño de control va en cada sitio.

## Impact

- `apps/docs/src/content/standards/components.yaml` y su visual. En los componentes solo cambia algo si el repaso encuentra una fila con dos alturas; en ese caso, changeset de parche.
- No cambia ningún tamaño ni su valor por defecto.

# Una sola cabecera

## Why

Hay dos componentes para la barra de arriba: `HeaderNav`, para apps, y `MarketingNav`, para webs públicas. Los dos llevan marca, enlaces, acciones y menú móvil, cada uno con su código. Quien empieza una web tiene que elegir sin saber qué los distingue, y si se equivoca no puede tener las dos cosas.

Un proyecto en 0.x puede quitar un componente sin avisar en una versión anterior. Después de la beta ya no.

## What Changes

**`HeaderNav` gana lo que solo tenía `MarketingNav`**

- Un elemento puede llevar `panel`: un botón que abre un menú grande, con columnas, cabecera, tarjeta al lado y pie.
- Los paneles se abren bajo su botón o a todo el ancho de la cabecera.
- La cabecera puede flotar en una caja.
- Las acciones pueden ir al pie del menú del móvil, a todo el ancho.

**`MarketingNav` se retira**

- Se van el componente, su ficha y sus tipos. Las plantillas de los paneles (`NavMenu.Section`, `NavMenu.Item` y `NavMenu.Card`) siguen igual.
- Sus catorce valores de `type` se quedan en dos ajustes del panel: el ancho, y a qué lado va la tarjeta.
- En el móvil, los paneles se abren dentro del menú único de `unify-mobile-menu`.

## Capabilities

### Modified Capabilities

- `component-library`: `HeaderNav` y la cabecera de marketing.

## Impact

- `@jotis-me/react`: cambio incompatible, en `minor` por estar en 0.x. El changeset lleva una tabla para pasar de uno a otro.
- Iter usa `MarketingNav` en su parte pública, solo con la marca. Tiene la 0.11 y no nota nada hasta que se actualice; entonces es cambiar el nombre.
- La cabecera de marketing baja de 72 a 64 px de alto y toma los enlaces de `HeaderNav`.
- `apps/docs`: los ejemplos pasan a la ficha de `HeaderNav`, y la dirección de la ficha retirada lleva a ella.

## Fuera de este cambio

- `PageHeader`: es el título de una página, no la barra de arriba.
- `SidebarNav`: sigue siendo otro componente. Solo comparte el menú del móvil.

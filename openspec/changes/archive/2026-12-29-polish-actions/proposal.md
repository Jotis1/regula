# Repaso de los componentes de Acciones

## Why

Es el primer grupo del repaso de componentes antes de la beta. Leyendo los nueve de Acciones y midiéndolos en Chromium y WebKit han salido cinco fallos y seis mejoras pequeñas. El más serio: `Button` se desactiva al cargar, y quien va con teclado pierde el foco y no lo recupera.

## What Changes

**Fallos**

- **`Button` conserva el foco al cargar.** Con `loading` deja de llevar `disabled` y pasa a `aria-disabled`. Pulsarlo, o enviar el formulario con Intro, no hace nada mientras carga.
- **`Button` aplica `label` también con texto**, como ya dice su ficha y hace `ToggleButton`.
- **`Button` con `href` desactivado** no reacciona al ratón.
- **`CloseButton` desactivado** se atenúa y no reacciona al ratón.
- **`ButtonGroup` no se sale de su caja.** Si no cabe, se desplaza por dentro, y los textos no se parten en dos líneas.

**Mejoras**

- **`SocialButton`** admite `loading`.
- **`SocialButton`** en negro (Apple, X y Figma) se aclara un poco al pasar el ratón.
- **`ButtonGroup`** admite `disabled`, en una opción o en el grupo entero.
- **`CopyValue`** avisa a los lectores de pantalla de que ha copiado, o de que no ha podido, aunque no haya un `CopyTooltip` en la página. Si lo hay, avisa solo él.
- **`Button`** con `destructive` y `link-gray` sale en rojo.
- **La ficha de `CloseButton`** dice cuándo usarlo y cómo se lee.

## Capabilities

### Modified Capabilities

- `component-library`: `Button`, `CloseButton`, `ButtonGroup`, `SocialButton` y `CopyValue`.

## Impact

- `@jotis-me/react`: changeset `minor`. No rompe tipos. Lo que cambia para quien ya lo usa: un `Button` cargando ya no cumple `:disabled` ni `toBeDisabled()`, sino `aria-disabled="true"`.
- `apps/docs`: fichas, ejemplos, capturas y tests.

## Fuera de este cambio

- `ButtonUtility`, `ToggleButton`, `SocialButtonGroup` y `AppStoreBadge`: no he visto nada que cambiar.
- El resto de grupos: cada uno tendrá su cambio.

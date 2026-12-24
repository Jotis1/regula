# Proposal

## Why

Las gráficas ya responden con movimiento a lo que haces, pero el resto de componentes cambia de golpe: el fondo de una pestaña salta de sitio, un `Modal` desaparece sin más y un aviso que se cierra hace saltar a los demás. `STA-003` ya permite animar dentro de los componentes, y la maqueta de estas animaciones está aprobada, así que toca llevarlas al paquete.

## What Changes

- **Al pulsar:** `Button`, `ButtonUtility` y `CloseButton` se hunden un poco. La zona que se pulsa no encoge. Al cargar, el indicador de `Button` se abre hueco en lugar de empujar el texto de golpe.
- **Al elegir:** el indicador de `Tabs` y `ButtonGroup` se desliza de una opción a otra, el tirador de `Toggle` se estira al mantenerlo pulsado y la marca de las casillas y los radios se dibuja o crece.
- **Al abrir y cerrar:** `Accordion`, `Modal`, `Slideout` y todos los paneles flotantes (`Dropdown`, `Select`, `DatePicker` y los que usan la misma capa) entran y salen con movimiento. También `CommandMenu`, `Tooltip`, `Disclosure` y los submenús de `SidebarNav`. Los avisos de `ToastProvider` también, y los demás ocupan su sitio sin saltar.
- **Al cambiar un dato:** la barra de `ProgressBar` y el arco de `ProgressCircle` van hasta el valor nuevo con su número. Un componente nuevo, `AnimatedNumber`, hace lo mismo con la cifra de `MetricCard` o cualquier otra.
- **Tests de movimiento:** recorren todos los tamaños de cada componente y fallan si algo salta al terminar, si se pierde un clic en el borde o si algo se mueve con movimiento reducido.

No hay cambios que rompan la API. Lo que puede afectar a una app:

- Un `Modal` o un `Slideout` que se cierra con `open={false}` sigue en el DOM 160 ms. Un test que compruebe en ese instante que ya no está tiene que esperar.
- Para que se vea la salida, la app deja el componente montado y cambia `open`. Con `{open && <Modal />}` desaparece de golpe, como ahora.

## Capabilities

### New Capabilities

Ninguna.

### Modified Capabilities

- `component-library`: requisitos nuevos para el movimiento al pulsar, al elegir, al abrir y cerrar y al cambiar un dato, y el componente `AnimatedNumber`. No cambia ningún requisito existente.

## Impact

- **`packages/react`:** los componentes citados, `internal/layer.tsx`, `internal/choice.tsx`, los paneles flotantes, un archivo nuevo con las duraciones y curvas comunes, y `size-budget.json` si alguno crece.
- **`apps/docs`:** fichas, ejemplo de `AnimatedNumber`, e2e de movimiento y las capturas que cambien.
- **`examples`:** uso de `AnimatedNumber` desde una página de servidor de Next.js y desde Astro.
- **Dependencias:** ninguna nueva. El indicador que se desliza y las salidas ya los trae `react-aria-components` 1.23.
- **Versión:** `minor`.

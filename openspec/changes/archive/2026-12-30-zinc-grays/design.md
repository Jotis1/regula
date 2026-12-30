# Diseño

## D1. La tabla

Los valores son los de Tailwind 4, la misma fuente de los grises de ahora. Se comprueban contra el paquete instalado antes de cambiarlos.

| Escalón | `neutral` | `zinc` |
| --- | --- | --- |
| 50 | `#fafafa` | `#fafafa` |
| 100 | `#f5f5f5` | `#f4f4f5` |
| 200 | `#e5e5e5` | `#e4e4e7` |
| 300 | `#d4d4d4` | `#d4d4d8` |
| 400 | `#a1a1a1` | `#9f9fa9` |
| 500 | `#737373` | `#71717b` |
| 600 | `#525252` | `#52525c` |
| 700 | `#404040` | `#3f3f46` |
| 800 | `#262626` | `#27272a` |
| 900 | `#171717` | `#18181b` |
| 950 | `#0a0a0a` | `#09090b` |

El blanco sigue siendo blanco. Los tokens que llevan un gris dentro, como el hueco del anillo de foco en oscuro, cambian también.

## D2. Los grises sueltos

| Sitio | Qué se hace |
| --- | --- |
| `CreditCard`, `TokenSwatch` | El mismo escalón de zinc |
| Paleta de `TextEditor` | El mismo escalón. Un texto ya guardado conserva su color, pero su muestra deja de salir marcada |
| `AppIcon` en `mono` | El mismo escalón, para que el icono y la app tengan el mismo negro |
| `ColorPicker` | Nada: enseña las cinco paletas de grises a propósito |
| `SocialButton`, `logos`, `payments` | Nada: son marcas de otros |

Un test busca en el código del paquete los grises `neutral` que queden, con esas excepciones escritas. Así no vuelve a colarse uno.

## D3. El contraste

Medido el 2026-12-30 sobre 420 parejas de texto e iconos con fondos grises, en cada tema: solo dos cruzan un mínimo. `fg-quaternary` y `text-editor-icon-fg` sobre `bg-secondary-solid` bajan de 3,02 a 2,94, y el mínimo para un icono es 3. Se miran los sitios donde se usan juntas: si hay alguno, va a la lista de excepciones de Color, como decidió Jotis para las demás.

## Riesgos

- **Un cambio tan repartido tapa un fallo.** Las capturas cambian todas a la vez y nadie mira 450. El cambio va en un commit que solo toca colores, y se revisan a mano las de los componentes con grises propios.

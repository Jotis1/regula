---
"@jotis-me/react": patch
---

Los iconos de la navegación bajan de 24 a 20 px, para que no pesen más que los nombres.

- `SidebarNav`: los iconos con nombre al lado. El tipo `slim` sigue en 24 px. Un icono ya pintado, como `<Home size={24} />`, conserva su tamaño: pasa el componente.
- `HeaderNav`: los iconos del panel móvil.

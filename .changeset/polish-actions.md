---
"@jotis-me/react": minor
---

Repaso de los botones: `Button` conserva el foco mientras carga, y los demás componentes de Acciones corrigen detalles.

- `Button`: con `loading` ya no lleva `disabled`, sino `aria-disabled`, y así no pierde el foco. Sigue sin poder pulsarse ni enviar el formulario. Si un test comprobaba `disabled` mientras carga, cámbialo por `aria-disabled`.
- `Button`: `label` cambia el nombre accesible también cuando lleva texto, un enlace desactivado no reacciona al ratón y `destructive` sale en rojo en todas las jerarquías.
- `CloseButton`: desactivado se atenúa y no reacciona al ratón.
- `ButtonGroup`: si no cabe, se desplaza dentro de su caja en lugar de salirse. Admite `disabled` en una opción o en el grupo entero.
- `SocialButton`: admite `loading`, y los de fondo negro se aclaran al pasar el ratón.
- `CopyValue`: anuncia a los lectores de pantalla el resultado de la copia, también sin un `CopyTooltip` en la página.

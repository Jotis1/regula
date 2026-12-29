# Pequeños añadidos en menús, comandos y árbol

## Why

En el repaso del grupo Navegación han salido cinco cosas que no fallan, pero que una app echa en falta enseguida: una opción de menú que no se puede usar ahora, una que lleva a otra página, buscar palabras sueltas, el atajo de Windows y abrir carpetas desde la app.

## What Changes

- `Dropdown`: una opción puede ir desactivada (`disabled`), como ya permite `ContextMenu`, o ser un enlace (`href`).
- `CommandMenu`: encuentra las palabras en cualquier orden. «iter proyecto» encuentra «Abrir proyecto de Iter».
- `CommandMenu`: `shortcut` cambia el atajo que se ve junto al buscador («Ctrl K»), o lo quita con un texto vacío. Hoy dice siempre «⌘K».
- `TreeView`: la app puede llevar las carpetas abiertas, con `open` y `onOpenChange`.
- `SidebarNav`: el botón de cerrar sesión de la ficha sale solo si se pasa `onLogout`. Hoy sale siempre, y sin `onLogout` no hace nada.

## Capabilities

### Modified Capabilities

- `component-library`: `Dropdown`, `CommandMenu`, `TreeView` y `SidebarNav`.

## Impact

- `@jotis-me/react`: changeset `minor`. Quien pinte `user` sin `onLogout` en `SidebarNav` dejará de ver el botón.
- `apps/docs`: fichas y ejemplos. El buscador de la web enseña «Ctrl K» o «⌘K» según el sistema.

## Fuera de este cambio

- Submenús en `Dropdown`: para eso está `ContextMenu`.
- Que `CommandMenu` adivine el sistema: el servidor no lo sabe, y el texto cambiaría al cargar.
- Cargar carpetas de `TreeView` al abrirlas: con `onOpenChange` ya lo puede hacer la app.

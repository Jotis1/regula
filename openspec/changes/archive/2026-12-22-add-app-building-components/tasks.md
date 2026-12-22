# Tasks

## 1. Avisos

- [x] 1.1 `ToastProvider` y `useToast` en `packages/react` (D1), exportados con sus tipos y con «Avisos» en `internal/strings.ts`. Comprobar con un test: los tres escenarios de la spec, `dismiss` y que el `onClose` propio del aviso se sigue llamando
- [x] 1.2 Ficha `toast-provider.md`, entrada en el catálogo, ejemplo visual y capturas aprobadas (D6). Revisar las capturas a mano

## 2. Valor copiable

- [x] 2.1 `CopyValue` (D2), exportado, con `labels.copy`. Comprobar con un test: copia `value`, muestra `children` si los hay y cambia el icono al check
- [x] 2.2 Ficha `copy-value.md`, catálogo, ejemplo visual y capturas (D6)

## 3. Contenedor

- [x] 3.1 Comprobar qué corte usa la web para escritorio y fijar el de `Container` (D3)
- [x] 3.2 `Container`, exportado. Comprobar con un test las clases de ancho y padding y `as`, y con un e2e los dos escenarios de la spec (360 px y 1600 px)
- [x] 3.3 Ficha `container.md`, catálogo, ejemplo visual y capturas (D6). La ficha de layout de los fundamentos enlaza al componente

## 4. Dropdown y Table

- [x] 4.1 `triggerLabel` en `Dropdown` (D4), en su ficha. Comprobar con un test: nombre del botón y del menú abierto, texto visible sin cambios, e ignorado con `trigger`
- [x] 4.2 Sección «Muchas columnas» en `table.md` (D5)

## 5. Cierre

- [x] 5.1 Changeset minor de `@jotis-me/react`
- [x] 5.2 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev`, `bun run check:ci`, `bunx turbo run build typecheck test` y los e2e de chromium de la web
- [x] 5.3 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR (`AGT-007`)

## Workflow follow-up

- Marcar en la #81 los puntos de toasts, valor copiable, `Container`, `Dropdown` y `Table`.
- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.

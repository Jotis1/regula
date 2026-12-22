# Tasks

## 1. Catálogo y proveedor del paquete

- [x] 1.1 `messages/es.ts` con `es` y `Messages` (D1), y `plural` (D2) con su test (uno, varios, cero y miles con separador)
- [x] 1.2 Los siete plurales hechos a mano, rehechos con `plural`. Comprobar con un test de cada uno en 1 y en 3
- [x] 1.3 `RegulaMessages` y `useMessages` (D3). Comprobar con un test el orden de prioridad (prop suelta, `labels`, proveedor y `es`) y que sin proveedor todo sigue en español

## 2. Componentes

- [x] 2.1 Los 54 componentes que usan `defaultStrings` pasan a `useMessages` (cliente) o a `es` (servidor), con cada texto sustituible (D4)
- [x] 2.2 Los textos escritos en el JSX (unos 140, la mayoría en `ColorPicker`, `Message`, `StreamScene`, `VideoPlayer`, `TextEditor` y `Pagination`) entran en el catálogo y en el `labels` de su componente
- [x] 2.3 Test de JSX sin textos y test de claves usadas (D6). Pasan sin tocarlos los tests de HTML de compatibilidad (D5)
- [x] 2.4 Fichas: `labels` en las props de cada componente que lo gana, y la ficha de `RegulaMessages`, con su página, catálogo, ejemplos y capturas, y con la lista de los Server Components que no ven el proveedor

## 3. Cierre

- [x] 3.1 `LOC-003` y `LOC-004` siguen en `standards-exceptions.json` solo para la web: motivo nuevo (la web solo está en español y su traducción va en un cambio propio) y fecha revisada
- [x] 3.2 Changeset minor de `@jotis-me/react`
- [x] 3.3 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev`, `bun run check:ci`, `bunx turbo run build typecheck test` y los e2e de chromium de la web y de los ejemplos, sin cambiar ninguna captura de las que ya había
- [x] 3.4 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR (`AGT-007`)

## Workflow follow-up

- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.

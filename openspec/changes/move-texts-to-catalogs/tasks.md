# Tasks

## 1. Catálogo y proveedor del paquete

- [ ] 1.1 `messages/es.ts` con `es` y `Messages` (D1), y `plural` (D2) con su test (uno, varios, cero y miles con separador)
- [ ] 1.2 Los siete plurales hechos a mano, rehechos con `plural`. Comprobar con un test de cada uno en 1 y en 3
- [ ] 1.3 `RegulaMessages`, `useMessages`, `useLabels` y `messagesOf` (D3). Comprobar con un test el orden de prioridad (prop suelta, `labels`, proveedor y `es`) y que sin proveedor todo sigue en español

## 2. Componentes

- [ ] 2.1 Los 54 componentes que usan `defaultStrings` pasan a `useLabels` (cliente) o `messagesOf` (servidor), con su `labels` (D4)
- [ ] 2.2 Los textos escritos en el JSX (unos 140, la mayoría en `ColorPicker`, `Message`, `StreamScene`, `VideoPlayer`, `TextEditor` y `Pagination`) entran en el catálogo y en el `labels` de su componente
- [ ] 2.3 Test de JSX sin textos y test de claves usadas (D7). Pasan sin tocarlos los tests de HTML de compatibilidad (D5)
- [ ] 2.4 Fichas: `labels` en las props de cada componente que lo gana, y la ficha de `RegulaMessages`, con su página, catálogo, ejemplos y capturas, y con la lista de los Server Components que no ven el proveedor

## 3. Web

- [ ] 3.1 `src/messages/es.ts`, `t` y `src/lib/plural.ts` (D6)
- [ ] 3.2 Plantillas, páginas y componentes de Astro y de React de la web leen sus textos del catálogo. Las frases con números, como mensajes completos
- [ ] 3.3 Test de textos fuera del catálogo en la web (D7). Pasan los e2e de chromium sin cambiar ninguna captura

## 4. Cierre

- [ ] 4.1 `LOC-003` y `LOC-004` salen de `standards-exceptions.json`
- [ ] 4.2 Changeset minor de `@jotis-me/react`
- [ ] 4.3 Pasan `bunx biome ci --error-on-warnings .`, `bun run check:dev`, `bun run check:ci`, `bunx turbo run build typecheck test` y los e2e de chromium de la web y de los ejemplos
- [ ] 4.4 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR (`AGT-007`)

## Workflow follow-up

- Archivar con `/opsx:archive` en una PR aparte, solo de `openspec/`.

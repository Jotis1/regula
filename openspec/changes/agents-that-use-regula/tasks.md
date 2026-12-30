## 1. Antes de programar

- [x] 1.1 Con la 0.28.0 publicada, poner la rama al día con `main`
- [x] 1.2 Probar en Claude Code lo que no está documentado: `alwaysLoad` con y sin red, cuánto contexto ocupa, y el identificador de sesión en un subagente y tras compactar. Apuntarlo en `design.md` y, si algo sale mal, decírselo a Jotis antes de seguir

## 2. `Card`

- [x] 2.1 Componente, exportación, ejemplos, ficha, controles y tests, también con texto largo y a 320 px
- [x] 2.2 Enseñar a Jotis la captura en claro y oscuro antes de aprobarla
- [x] 2.3 La receta del tablero y la ficha de `CardHeader` la usan

## 3. Buscador

- [x] 3.1 Test con las 38 búsquedas, que falle antes del cambio
- [x] 3.2 Singular, alias con su propio peso y alias nuevos

## 4. Claude Code y OpenSpec

- [ ] 4.1 `alwaysLoad` en el `.mcp.json` del repo, la guía y `AGT-003`
- [ ] 4.2 El hook, con un test por escenario, y su configuración en `.claude/settings.json`
- [ ] 4.3 La regla en `openspec/config.yaml` y en `AGT-013`
- [ ] 4.4 `/start/mcp/` con las tres cosas

## 5. Cierre

- [ ] 5.1 Changeset, tests, tipos, Biome, `check:dev`, `check:ci` y e2e de lo tocado
- [ ] 5.2 Publicado, repetir las 38 búsquedas contra el servidor de verdad
- [ ] 5.3 Archivar

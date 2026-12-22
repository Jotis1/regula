# Tasks

## 1. Formato

- [ ] 1.1 Añadir a `VER-005`, `VER-012`, `VER-013` y `SEO-006` la frase de los proyectos en 0.x
- [ ] 1.2 Admitir `visual` en los ejemplos y pintarlo en `StandardRule.astro`. Test: un `visual` sin archivo, o un archivo sin norma, falla y se nombra
- [ ] 1.3 Admitir la referencia de un área y pintarla tras sus normas. Test: sale en `/standards.json` con el texto de sus componentes

## 2. Normas

- [ ] 2.1 Contenido, Color y Tipografía, con sus dibujos y su referencia
- [ ] 2.2 Espaciado, Sombras y estados, Iconografía y Fondos
- [ ] 2.3 Marca, Stream, Documentos y PDF, y Componentes
- [ ] 2.4 Pasar a `ACC-004`, `ACC-005`, `ACC-008` y `LOC-002` los ejemplos que les tocan
- [ ] 2.5 Enlazar cada norma de Componentes desde la ficha de su componente
- [ ] 2.6 Comparar los once MDX con su destino, frase a frase, y anotar en la PR lo que no se mueve

## 3. MCP

- [ ] 3.1 `detail` en `list_standards`. Test: con área trae enunciados y referencia; sin área, un error que lo explica
- [ ] 3.2 Quitar las herramientas de fundamentos, `/foundations.json` y su grupo de `search`; instrucciones y `/start/mcp/` al día
- [ ] 3.3 Contrato en `0.4.0`, con el historial renumerado de `0.1.0` a `0.3.0`

## 4. Web

- [ ] 4.1 Quitar Fundamentos del menú, la portada, el pie y la búsqueda, y borrar sus páginas y el código que solo usaban
- [ ] 4.2 Cambiar los enlaces internos, el README de `@jotis-me/tokens` (con su changeset) y la guía del artefacto
- [ ] 4.3 Pasar los tests, los presupuestos de peso y Lighthouse a las páginas nuevas

## 5. Cierre

- [ ] 5.1 Pasan Biome, `check:dev`, `check:ci`, `build`, `typecheck`, `test` y los e2e
- [ ] 5.2 Revisar las once áreas en claro, en oscuro y a 390 px
- [ ] 5.3 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR
- [ ] 5.4 Tras desplegar, comprobar el MCP público con `list_standards` y `detail`

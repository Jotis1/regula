# Tasks

## 1. Campos a 16 px en táctil

- [x] 1.1 Listar todos los `input`, `textarea`, `select` y textos editables de `packages/react` que bajan de 16 px, también los que reciben el tamaño por una constante
- [x] 1.2 Añadirles `pointer-coarse:text-md`. Test: un e2e con puntero táctil mide el texto de cada campo y falla si baja de 16 px
- [x] 1.3 Comprobar a 360 px que ningún valor se corta y que la altura no cambia, y que con ratón las capturas aprobadas siguen iguales
- [x] 1.4 Poner al día la ficha de `Input` y añadir el changeset de `@jotis-me/react`

## 2. Normas

- [x] 2.1 `CMP-004` a `CMP-009`, con sus dibujos
- [x] 2.2 `ICN-004` a `ICN-006`, con sus dibujos
- [x] 2.3 `ACC-009`, y la página 404 en `CNT-006`
- [x] 2.4 Enlazar cada norma desde la ficha de sus componentes, sin repetir el texto
- [x] 2.5 Pasar los tests que cuentan normas de 198 a 208
- [x] 2.6 Comprobar que los componentes, la web y los ejemplos cumplen las normas nuevas. Lo que no, se arregla o se anota en la PR

## 3. Claude Design

- [x] 3.1 Añadir `ACC-009` a la guía del artefacto. Test: la guía trae las diez normas nuevas
- [x] 3.2 Generar el artefacto y comprobar que pasa sus tests

## 4. Cierre

- [x] 4.1 Pasan Biome, `check:dev`, `check:ci`, `build`, `typecheck`, `test` y los e2e
- [x] 4.2 Revisar las áreas cambiadas en claro, en oscuro y a 390 px
- [x] 4.3 Abrir la PR con el CI en verde. Fusionarla solo con permiso del usuario para esa PR
- [x] 4.4 Tras desplegar, comprobar las normas en el MCP público
- [x] 4.5 Publicar el artefacto «Jotis.me» con permiso del usuario, y comprobar que la guía trae las normas

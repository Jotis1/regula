## 1. Aspecto y tipo

- [x] 1.1 `variant`, `type` y los acabados en `Variant` según D1, con sus tipos exportados, tests, ejemplos y fichas
- [x] 1.2 Los valores nuevos de `Footer`, `BlogPostCard`, `JobPostCard`, `ScreenMockup` y `Testimonial` (D2)
- [ ] 1.3 Test que falla si un valor es un número de catálogo o si a un valor de `variant` o de `type` le falta su línea; después, las líneas (D3)

## 2. Textos

- [ ] 2.1 Test que falla si un componente trae un texto que solo se cambia con una prop suelta
- [ ] 2.2 Las props de D4 pasan a `labels`, sin perder el proveedor `RegulaMessages` ni el texto por defecto
- [x] 2.3 `labels` de `BarChart` y `LineChart` pasa a `categories`

## 3. Nombres sueltos

- [x] 3.1 Los de D5, con sus tests, ejemplos y fichas

- [x] 3.2 El aviso de `CopyTooltip` sobre la caja del campo (D7), con un test en el navegador que mida dónde sale

## 4. Lo que los nombra

- [ ] 4.1 Buscar los nombres viejos en fichas, recetas, normas, controles de la web, `examples/`, el artefacto y los README
- [x] 4.2 Normas `NAM-004` y `NAM-005`, con su porqué, sus ejemplos y la lista de nombres
- [ ] 4.3 Los tests de D8: nombres descartados y lista guardada de nombres, comprobando que cada uno falla cuando debe

## 5. Cierre

- [ ] 5.1 Changeset con la tabla de nombre viejo y nombre nuevo, y comprobar que `list_changes` la da como cambio que rompe
- [ ] 5.2 Tests, tipos, Biome, `check:dev`, `check:ci`, tamaño y e2e, también los de los ejemplos y el artefacto. Las capturas salen iguales
- [ ] 5.3 Preguntar al MCP por un pie con suscripción y otro con la app: la respuesta basta para elegir sin ver el dibujo
- [ ] 5.4 Archivar

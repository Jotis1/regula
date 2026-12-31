## 1. La base y una muestra (primera PR)

- [x] 1.1 Las rutas en los dos idiomas desde un solo archivo por página, sin cambiar ninguna dirección en español
- [x] 1.2 Catálogos de la interfaz en `src/lib/i18n`: cabecera, navegación, pie, búsqueda, tablas, galerías y 404
- [x] 1.3 Catálogo `en` en `@jotis-me/react`, con sus tests y su changeset
- [x] 1.4 Huella de cada texto traducido y el test que avisa cuando cambia
- [x] 1.5 Glosario y repaso automático de una traducción
- [x] 1.6 La muestra en inglés: portada, `Button`, un área de normas y una receta, con `noindex` y sin enlazar
- [x] 1.9 `locale` en los componentes de directo, con sus tests, su ficha y su changeset, y cifras y euros normales en el directo de muestra en inglés
- [x] 1.7 Medir construcción, CI y peso, y comprobar el código de los ejemplos
- [x] 1.8 Jotis da por bueno el tono de la muestra

## 2. El contenido (segunda PR)

- [x] 2.1 Las 149 fichas
- [x] 2.2 Las 28 áreas de normas y su referencia
- [x] 2.3 Las guías y las recetas
- [x] 2.4 Leer una muestra de cada lote contra el español

## 3. Lo demás y la salida (tercera PR)

- [ ] 3.1 Textos de los ejemplos, de los ejemplos interactivos y sus grupos de props, de las composiciones y de los dibujos de las normas, que tienen que decir lo mismo que sus pies en inglés
  - Hecho, salvo un hueco: unos 45 componentes de servidor (`Alert`, `SocialButton`, `StreamGoal`, `ExampleCard`...) llevan su texto por defecto en español y no leen `RegulaMessages`. En `/en/`, si el ejemplo no les pasa ese texto, sale en español. Es un cambio del paquete: lo decide Jotis
- [x] 3.2 Búsqueda, MCP con `lang`, JSON en `/en/` y contrato 0.15.0
- [x] 3.8 Lo que pintan las páginas de tokens, de contraste y del MCP: tablas, títulos con sus anclas, avisos de muestra y las descripciones de los tokens, que vienen del paquete
- [x] 3.3 Historial: changesets en los dos idiomas, su comprobación y el inglés de la 0.30.0
- [x] 3.4 `LNG-002` y quitar las excepciones de `LOC-003` y `LOC-004`
- [x] 3.5 Enlace de idioma en la cabecera y en el menú, `hreflang`, sitemap y fin del `noindex`
- [ ] 3.6 Idioma al entrar por la portada, elección recordada y aviso en las demás páginas; probarlo en la vista previa de Vercel
  - Programado y con tests; falta probar la redirección en la vista previa de Vercel
- [x] 3.7 `LOC-005`: la excepción de la portada, en los dos idiomas

## 4. Cierre

- [ ] 4.1 Tests, tipos, normas, peso y accesibilidad. En navegador, un recorrido en inglés por cada tipo de página, no la batería entera
- [ ] 4.2 Repasar la web en inglés en móvil y en ordenador, con los textos más largos
- [ ] 4.3 Archivar

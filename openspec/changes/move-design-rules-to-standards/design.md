# Design

## Context

Las normas son YAML validado (`src/lib/standards.ts`) del que salen las páginas, `/standards.json` y el MCP. Los fundamentos son once MDX, de los que `foundations-json.ts` extrae el texto para `/foundations.json`. Hoy hay 142 normas en 17 áreas.

## Goals / Non-Goals

**Goals:** una sola lista de normas, que un agente lea con pocas llamadas y una persona entienda de un vistazo. No perder nada de lo que hoy dicen los fundamentos.

**Non-Goals:** añadir reglas que hoy no existen. Este cambio mueve; el siguiente amplía.

## Decisions

- **D1. Áreas normales, sin un bloque «Diseño».** Van en la misma lista, entre Seguridad y Accesibilidad. Alternativa descartada: agrupar las áreas por familias, que volvería a separar el diseño del resto.
- **D2. Un ejemplo es código o dibujo.** `{ caption, lang, code }` o `{ caption, visual }`, donde `visual` nombra un dibujo de `src/components/standards/visuals/`, con un archivo por área. El dibujo solo pinta el espécimen: la frase y el veredicto salen del YAML, para no escribirlos dos veces.
- **D3. El dibujo no llega al JSON.** `/standards.json` y el MCP omiten `visual`. La frase tiene que entenderse sola.
- **D4. La referencia sigue en MDX.** Un archivo opcional por área en `src/content/standards-reference/`; las tablas de tokens de Tipografía, Espaciado y Sombras se añaden solas y también cuentan como referencia. Su texto se extrae con el código que hoy usa `/foundations.json`, y va en el campo `reference` del área.
- **D5. `detail` exige `area`.** Las 198 normas completas pasarían de 170 KB, lo contrario de lo que se busca.
- **D6. El contrato baja a `0.4.0`.** Es la siguiente a la `1.2.0`, que pasa a llamarse `0.3.0`. Bajar el número es posible porque no se publica en ningún registro: solo se anuncia. En 0.x, SemVer no promete compatibilidad, y un cambio incompatible sube la menor. Alternativas descartadas: `2.0.0` y `1.0.0-beta.0`, que anuncian una salida que no está cerca.
- **D6b. La salvedad de 0.x va en cada norma afectada.** Una frase en las cuatro, y no una norma aparte, porque quien lee `SEO-006` no iría a buscar otra que la anula. Es «antes de la primera beta» y no «antes de la 1.0.0»: una beta ya se anuncia y alguien la prueba.
- **D7. Sin normas repetidas.** El contraste sigue en `ACC-005`, el estado con palabra o icono en `ACC-008`, el nombre de un icono suelto en `ACC-004` y el formato de cifras y fechas en `LOC-002`. Sus ejemplos dibujados pasan a esas normas.

## Las normas

Nivel DEBE salvo donde dice (D), que es DEBERÍA. Todas se verifican en revisión.

| Área (`slug`) | Normas |
| --- | --- |
| Contenido (`content`) | `CNT-001` castellano de España, tuteo y frases cortas. `CNT-002` (D) voz cercana, sin jerga. `CNT-003` una broma por pantalla como mucho, y ninguna en pagos, borrados ni fallos graves. `CNT-004` los botones dicen un verbo. `CNT-005` mayúscula solo al principio. `CNT-006` un error dice qué pasa y cómo arreglarlo. `CNT-007` sin emojis, y exclamaciones solo si algo es realmente bueno |
| Color (`color`) | `COL-001` se usan tokens semánticos, por función. `COL-002` (D) neutro primero, dos o tres manchas de marca por pantalla. `COL-003` el fondo según el nivel de la superficie. `COL-004` el texto según su jerarquía. `COL-005` el borde según lo que separa. `COL-006` los estados en sus tres capas. `COL-007` las series de una gráfica en su orden, con leyenda desde tres. `COL-008` un tema dentro de otro, un solo nivel. `COL-009` el color de un cliente se pone con `brandCss` |
| Tipografía (`typography`) | `TYP-001` cada familia para lo suyo. `TYP-002` display sin bold. `TYP-003` tamaños solo de la escala. `TYP-004` párrafos de 720 px como mucho |
| Espaciado (`layout`) | `LAY-001` espacios de la escala. `LAY-002` (D) los habituales: 8, 16, 24 y 32. `LAY-003` el ancho de página lo pone `Container`. `LAY-004` el radio según la pieza. `LAY-005` (D) modales de 480 y paneles de 320 |
| Sombras y estados (`states`) | `STA-001` la sombra según la altura. `STA-002` hover de un escalón y deshabilitado al 50 %. `STA-003` sin animación decorativa, transiciones de 100 a 150 ms. `STA-004` el fondo de un modal. `STA-005` el anillo de foco del sistema |
| Iconografía (`iconography`) | `ICN-001` iconos de Untitled UI. `ICN-002` el tamaño lo pone el control. `ICN-003` el que falta se dibuja con el mismo trazo |
| Fondos (`backgrounds`) | `BKG-001` patrones solo tras cabeceras, estados vacíos y bienvenidas, con máscara. `BKG-002` trazos a mano, uno o dos, nunca en pantallas de trabajo. `BKG-003` en una maqueta van componentes reales |
| Marca (`brand`) | `BRA-001` «jotis.me» en la cabecera. `BRA-002` el icono de app sale de `AppIcon`, sin alterar su construcción. `BRA-003` el tono de la app solo vive en su icono. `BRA-004` letras y tono de una app nueva. `BRA-005` la variante según el tamaño y el sitio |
| Stream (`stream`) | `STM-001` siempre en oscuro. `STM-002` los tamaños de Twitch. `STM-003` solo se anima lo que aparece o se va. `STM-004` un acento, y «En directo» no va en rojo (lleva el punto verde de `StreamStatus`). `STM-005` las cifras de reloj en Geist tabular |
| Documentos y PDF (`print`) | `PRT-001` A4 con márgenes de 20 mm. `PRT-002` nada por debajo de 9 pt. `PRT-003` colores del tema claro. `PRT-004` fondo blanco, sin sombras ni tarjetas. `PRT-005` cabecera de tabla repetida y filas enteras. `PRT-006` estados con palabra y enlaces con su dirección. `PRT-007` título, idioma y texto seleccionable |
| Componentes (`components`) | `CMP-001` una acción principal por vista. `CMP-002` tablas mínimas, con una columna principal. `CMP-003` un banner a la vez |

Referencia: tokens de color, contraste y `brandCss` (Color); escalas (Tipografía, Espaciado y Sombras); construcción, variantes y tabla de apps (Marca); piezas y OBS (Stream); tamaños en puntos y código (Documentos y PDF).

## Risks / Trade-offs

- [Se pierde una regla al mover] → una tarea compara cada frase de los once MDX con su destino antes de borrarlos.
- [28 áreas en la navegación lateral] → tiene filtro. Si se hace larga, se decide con ella delante.
- [La lista sin `detail` crece de 142 a 198 normas] → el filtro por área la acorta, y su descripción lo dice.
- [Enlaces externos a `/foundations/` rotos] → aceptado por el usuario: Regula está en 0.x y nadie más la usa.
- [Un proyecto se queda en 0.x para no cumplir] → la salvedad solo cubre deprecar y redirigir. La versión y el changeset se piden siempre.

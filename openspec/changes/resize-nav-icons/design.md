# Design

## Context

Hoy `SidebarNav` y el panel móvil de `HeaderNav` pintan 24 px junto a texto de 16 px, como el Figma de Untitled UI. La flecha de desplegar de esas mismas filas ya mide 20 px.

Leído el 2026-12-26:

| Sistema | Qué dice |
| --- | --- |
| [Carbon](https://carbondesignsystem.com/elements/icons/usage/) | 16 px con texto de 14 y 20 px con texto de 16; 24 y 32 px cuando hace falta uno más grande |
| [Nuxeo](http://doc.nuxeo.com/design/icons/) | 16 px con texto de 14 y 20 px con texto de 16; 20 px en los botones de menú |
| [eBay](https://playbook.ebay.com/foundations/iconography/using-icons) | 16 px con texto de 12 o 14; 24 px con texto de 16 o 20 |

No hay un estándar único. Con texto de 16 px, dos de los tres piden 20 px.

## Goals / Non-Goals

**Goals:** una regla que sirva para cualquier pieza, no una lista de controles, y una navegación donde mande el texto.

**Non-Goals:** cambiar botones, campos o menús. No se añade ninguna prop para elegir el tamaño.

## Decisions

### D1. El tamaño sale del texto de al lado

| Junto a | Icono |
| --- | --- |
| Texto de 12 px, botones `xs` y menús | 16 px |
| Texto de 14 o 16 px | 20 px |
| Texto de 18 px o más, o sin texto | 24 px |

Con texto de 14 px, Carbon y Nuxeo piden 16 px. Se deja en 20 px porque es lo que ya llevan los botones y los campos de Regula: bajarlo cambiaría casi todos los componentes sin que nadie lo haya pedido.

Las marcas pequeñas dentro de una insignia, a 12 px, y las del interior de un control (la flecha de un campo, por ejemplo) no son el icono que acompaña al texto. Las sigue poniendo el control.

### D2. Qué cambia y qué no

Repasados los iconos de 24 px del paquete:

| Dónde | Al lado | Queda |
| --- | --- | --- |
| `SidebarNav` | Texto de 16 px | **20 px** |
| `HeaderNav`, panel móvil (secciones y enlaces de pie) | Texto de 16 px | **20 px** |
| `SidebarNav` `slim` | Nada | 24 px |
| `MarketingNav`, botón de menú | Nada | 24 px |
| `Accordion` | Texto de 18 px | 24 px |
| Miniaturas de archivo, `NowPlaying`, `StreamAlert`, `VideoPlayer`, `TeamMemberCard` | Van solos en su caja o en una esquina | 24 px |

### D3. La sangría baja con el icono

El nombre empieza 4 px antes, así que las subsecciones también: de 36 a 32 px en `SidebarNav` y de 48 a 44 px en `HeaderNav`. Sin eso, dejan de estar alineadas. El alto no cambia, porque lo pone la línea de texto, de 24 px.

### D4. Se aparta del Figma a propósito

El Figma lleva 24 px. Las fichas lo dicen, para que nadie lo «corrija» de vuelta.

## Risks / Trade-offs

- [Una app que pasa el icono ya pintado, `<Home size={24} />`, lo sigue viendo a 24 px] → El changeset lo dice: hay que pasar el componente, como ya pide `ICN-002`.
- [Capturas aprobadas que cambian] → Se revisan una a una y se renuevan solo las de navegación.

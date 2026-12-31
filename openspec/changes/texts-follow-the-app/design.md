# Diseño

## Context

Un componente sin `"use client"` se pinta en el servidor o en el navegador, según quién lo use. En un Server Component de Next no existe `useContext`, así que estos 42 toman sus textos directamente del catálogo `es`.

El paquete ya tiene este problema resuelto en un sitio: `internal/link.tsx` es una pieza de cliente que lee el proveedor para decir «se abre en otra pestaña», y la usan componentes que se pintan en el servidor.

## Prueba hecha

El 2026-12-31 se comparó en `examples/next` (Next 16.5.3, `next build`), con un proveedor en inglés alrededor de la página:

| Solución                                         | Usado en un Server Component | Usado en un componente de cliente |
| ------------------------------------------------ | ---------------------------- | --------------------------------- |
| El componente llama a `useContext` si existe     | «Cerrar» (mal)               | «Close»                           |
| Una pieza de cliente pinta el texto              | «Close»                      | «Close»                           |

La segunda también acertó con un texto con datos («3 left») y con un `aria-label`. La prueba se borró: era de usar y tirar.

## Decisions

### D1. El texto lo pinta una pieza de cliente

Una pieza interna, `internal/said.tsx`, con dos formas:

- `Said`: un texto a la vista o para el lector de pantalla.
- `Named`: un elemento cuyo nombre accesible sale del catálogo (`aria-label`, y `title` o `placeholder` donde haga falta).

Reciben la clave del catálogo, sus datos y la frase ya hecha en español, que se usa si no hay proveedor. Así el catálogo español entero no entra en el navegador. Las claves se comprueban con TypeScript contra `Messages`.

Descartado:

- **`useContext` si existe.** Es lo que se propuso primero. Deja en español todo lo que pinta el servidor, que en Next es lo normal.
- **`"use client"` en los 42.** Una página de servidor ya no podría pasarles un icono (`iconLeading={Plus}`) ni un `labels` con funciones.
- **Un idioma global que se configura una vez.** El servidor atiende a la vez a personas con idiomas distintos.

### D2. `labels` se resuelve antes

Si llega `labels`, el componente pinta ese texto tal cual y no usa la pieza. Así una función de `labels` se sigue ejecutando donde se escribió y nunca tiene que pasar del servidor al navegador.

### D3. Las cifras de dentro de una frase

«Faltan 1.000 para la meta» lleva una cifra con formato. La pieza recibe el número, no el texto, y lo escribe con el `locale` de la prop, el del catálogo o `es-ES`, en ese orden. Si no, saldría una frase en inglés con los puntos del español. `StreamFigure`, `StreamNumber` y el signo de porcentaje siguen el mismo orden.

### D4. Un test que no se puede olvidar

Un catálogo de prueba cambia cada texto por una marca. El test pinta cada componente con ese catálogo, con sus partes opcionales a la vista, y falla si sale un texto de `es`. Una segunda comprobación falla si un componente nuevo importa `es` y no está en el test.

En `examples/next`, una página de servidor en inglés comprueba lo mismo en un navegador y que no hay avisos de hidratación.

## UI

No cambia el aspecto, así que no hay receta ni componentes que elegir. Los textos en inglés suelen ser algo más largos o más cortos: se aplica `LOC-006`.

## Risks

- **`Named` envuelve elementos con foco y eventos.** Tiene que pasar `ref` y eventos sin tocarlos. Lo cubren los tests de cada componente, que no deberían cambiar.
- **Peso.** Se mide antes y después con las comprobaciones de peso de la web y el `next build` del ejemplo. Si una página pasa su límite, se para y se consulta.
- **Orden de archivo.** El requisito de las cifras del directo aún está en `site-in-english`: ese cambio se archiva antes que este.

# Design

## Context

El paquete ya tiene la base: `internal/strings.ts` concentra 183 textos con un formato de catálogo, y 27 componentes aceptan `labels` con un `Partial` de sus textos. Lo que falta es poder sustituir el catálogo, llegar a los textos que siguen en el JSX y a los componentes sin `labels`, y resolver los plurales con las reglas del idioma.

Hay una restricción: 28 componentes con textos son Server Components (no llevan `"use client"`) y no pueden leer un contexto de React.

## Decisions

### D1. El catálogo `es` y su tipo

`packages/react/src/messages/es.ts` exporta `es`, con el tipo `Messages` derivado de él (`typeof es`, con las funciones tipadas). Es el antiguo `defaultStrings`, más los textos que hoy están en el JSX, con claves en inglés y en camelCase como las actuales.

El índice exporta `es` y `type Messages`. `internal/strings.ts` desaparece.

### D2. Plurales con `Intl.PluralRules`

Un helper interno, `plural(locale, n, { one, other })`, elige la forma con `new Intl.PluralRules(locale).select(n)` y formatea el número con `Intl.NumberFormat(locale)`. Así queda «1.284 votos» y no «1284 votos».

El catálogo lleva su `locale: "es-ES"`, y cada mensaje con plural lo usa:

```ts
pollVotes: (n: number) => plural(es.locale, n, { one: "# voto", other: "# votos" })
```

Los siete plurales hechos a mano se rehacen así. Los que hoy reciben el número como texto (`pollVotes(n: string)`) pasan a recibir un número, que es lo que es. Si alguno está en la API pública, se mantiene la firma vieja aceptando también texto.

No se añade dependencia de ICU: `Intl` basta para las formas que usan los textos del paquete.

### D3. `RegulaMessages` y cómo lee un componente

`RegulaMessages` es un componente cliente con un contexto que guarda `{ ...es, ...messages }`. El hook interno `useMessages()` devuelve el catálogo del contexto o, sin proveedor, `es`.

En un componente, los textos se resuelven en este orden, de más a menos prioridad:
1. la prop suelta de siempre (`closeLabel`, `label`), si la hay;
2. `labels`;
3. el proveedor;
4. `es`.

Un helper interno, `useLabels(labels)`, devuelve `{ ...useMessages(), ...labels }`.

Los Server Components no pueden llamar a `useContext`. Usan `messagesOf(labels)`, que devuelve `{ ...es, ...labels }` sin contexto. Por eso, en Next, un Server Component no ve `RegulaMessages`. La ficha del proveedor lo dice, y su página lista esos componentes.

### D4. `labels` en todos los componentes con textos

Cada componente con textos acepta `labels?: Partial<Pick<Messages, ...claves que usa>>`, con su tipo exportado (`<Nombre>Labels`), como ya hacen `CopyTooltip` y `Table`. Los que ya tienen `labels` con otras claves las mantienen, y sus claves pasan a ser las del catálogo con el mismo nombre. Si un nombre choca, gana el que ya era público.

### D5. Ninguna rotura

Los valores por defecto no cambian, así que un componente sin proveedor ni `labels` pinta lo mismo que antes. Los tests de HTML de compatibilidad (`media-feed-before.json`) siguen pasando sin tocarlos, y son la prueba de que no se ha roto nada.

### D6. La web: `src/messages/es.ts` y `t`

La web tiene su propio catálogo, `apps/docs/src/messages/es.ts`, con claves agrupadas por zona (`nav`, `search`, `componentPage`, `icons`, `playground`…). `t(key, values?)` lo lee con autocompletado de claves.

Las frases con números son funciones del catálogo, con el mismo `plural` (D2), copiado a `src/lib/plural.ts`, porque la web no importa lo interno del paquete.

No hay proveedor: la web solo tiene un idioma. Astro y las islas de React importan `t` directamente. Un segundo idioma sería un segundo fichero y elegir cuál carga.

Quedan fuera del catálogo:
- el contenido de `content/` (fichas, normas, fundamentos);
- los datos de demostración de `features/visual`, `features/playground` y `lib/starts`;
- los fragmentos de código.

### D7. Cómo se comprueba

- **Paquete:** un test recorre los `.tsx` de `components/` con el compilador de TypeScript y falla si encuentra un `JsxText`, o un literal en `aria-label`, `title`, `alt` o `placeholder`, con letras y que no sea un nombre propio de la lista permitida (`Google Play`, `App Store`…).
- **Catálogo:** otro test comprueba que cada clave de `es` la usa algún componente.
- **Proveedor y `labels`:** un test de render prueba el orden de D3 con `Modal` y `Pagination`, y un Server Component con `labels`.
- **Web:** el mismo test de JSX sobre `src/components`, `src/layouts`, `src/pages` y `src/features/search`, con los `.astro` leídos como texto y sus nodos de texto buscados.
- **Excepciones:** `check:dev` ya falla si una excepción caduca. Al borrarlas, la propia norma pasa a revisión normal.

## Risks / Trade-offs

- **Server Components y el proveedor:** una app de Next en otro idioma tiene que pasar `labels` a los Server Components con textos. Es el límite de React sin contexto en el servidor. Moverlos a cliente para que vean el proveedor les quitaría lo de funcionar sin JavaScript, que es una propiedad documentada. Si un día hace falta, la salida es un `RegulaMessages` de servidor con `cache()` de React.
- **Tamaño:** el cambio toca unos 75 componentes y unas 40 plantillas de la web. Va por fases (tareas 1 a 4), con un commit por fase y todo en verde entre fases.
- **Nombres de claves:** el catálogo pasa a ser API pública. Un nombre mal elegido cuesta una ruptura después, así que las claves se revisan en la PR antes de fusionar.

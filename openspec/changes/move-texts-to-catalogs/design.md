# Design

## Context

El paquete ya tiene la base: `internal/strings.ts` concentra 183 textos con un formato de catálogo, y 27 componentes aceptan `labels` con un `Partial` de sus textos. Lo que falta es poder sustituir el catálogo, llegar a los textos que siguen en el JSX y a los componentes sin `labels`, y resolver los plurales con las reglas del idioma.

Hay una restricción: 28 componentes con textos son Server Components (no llevan `"use client"`) y no pueden leer un contexto de React.

## Decisions

### D1. El catálogo `es` y su tipo

`packages/react/src/messages/es.ts` exporta `es`, con el tipo `Messages` derivado de él (`typeof es`, con las funciones tipadas). Es el antiguo `defaultStrings`, más los textos que hoy están en el JSX, con claves en inglés y en camelCase como las actuales.

Los textos de un componente con muchos van en un grupo (`colorPicker`, `table`, `chart`…), para que el catálogo no tenga cien claves sueltas de un solo componente.

El índice exporta `es`, `type Messages` y `type MessagesOverride` (una parte del catálogo, también dentro de los grupos). `internal/strings.ts` desaparece. `defaultStrings` y `Strings`, que ya eran públicos, siguen como alias obsoletos.

### D2. Plurales con `Intl.PluralRules`

Un helper interno, `plural(locale, n, { one, other })`, elige la forma con `new Intl.PluralRules(locale).select(n)` y formatea el número con `Intl.NumberFormat(locale)`. Así queda «1.284 votos» y no «1284 votos».

El catálogo lleva su `locale: "es-ES"`. Los componentes de cliente que escriben fechas o números (`CalendarView`, `DatePicker`, `NumberInput`, `ColorPicker`) usan el `locale` del catálogo, porque un calendario con los botones en inglés y los meses en español no sirve. Cada mensaje con plural lo usa también:

```ts
pollVotes: (n: number) => plural(es.locale, n, { one: "# voto", other: "# votos" })
```

Los siete plurales hechos a mano se rehacen así. Los que hoy reciben el número como texto (`pollVotes(n: string)`) pasan a recibir un número, que es lo que es. Si alguno está en la API pública, se mantiene la firma vieja aceptando también texto.

No se añade dependencia de ICU: `Intl` basta para las formas que usan los textos del paquete.

### D3. `RegulaMessages` y cómo lee un componente

`RegulaMessages` es un componente cliente con un contexto que guarda `es` con lo que llega en `messages`, grupo a grupo. Uno anidado parte del de fuera. El hook interno `useMessages()` devuelve el catálogo del contexto o, sin proveedor, `es`.

En un componente, los textos se resuelven en este orden, de más a menos prioridad:
1. la prop suelta de siempre (`closeLabel`, `label`), si la hay;
2. `labels`;
3. el proveedor;
4. `es`.

Los Server Components no pueden llamar a `useContext`: leen `es` directamente. Si un componente de cliente pinta uno de ellos (`Modal` con su `CloseButton`), le pasa el texto. Por eso, en Next, un Server Component no ve `RegulaMessages`. La ficha del proveedor los lista, y un test comprueba la lista. También dice que un catálogo con funciones no pasa de un Server Component a uno de cliente: hace falta un componente propio con `"use client"`.

### D4. `labels` en todos los componentes con textos

Todo texto de un componente se puede cambiar en él: con su prop suelta (`closeLabel`, `aria-label`) si la tiene o, si no, con `labels`, como ya hacían `CopyTooltip` y `Table`. No se añade `labels` donde las props sueltas ya cubren todos los textos: serían dos formas de hacer lo mismo. Los que ya tienen `labels` con otras claves las mantienen, y sus claves pasan a ser las del catálogo con el mismo nombre. Si un nombre choca, gana el que ya era público.

### D5. Ninguna rotura

Los valores por defecto no cambian, así que un componente sin proveedor ni `labels` pinta lo mismo que antes. Los tests de HTML de compatibilidad (`media-feed-before.json`) siguen pasando sin tocarlos, y son la prueba de que no se ha roto nada.

### D6. Cómo se comprueba

- **Paquete:** un test recorre los `.tsx` de `components/` con el compilador de TypeScript y falla si encuentra un `JsxText`, o un literal en `aria-label`, `title`, `alt` o `placeholder`, con letras y que no sea un nombre propio de la lista permitida (`Google Play`, `App Store`…).
- **Catálogo:** otro test comprueba que cada clave de `es` la usa algún componente.
- **Proveedor y `labels`:** un test de render prueba el orden de D3 con `Modal` y `Pagination`, y un Server Component con `labels`.
- **Excepciones:** `check:dev` ya falla si una excepción caduca. Las dos que quedan pasan a nombrar solo la web.

## Risks / Trade-offs

- **Server Components y el proveedor:** una app de Next en otro idioma tiene que pasar `labels` a los Server Components con textos. Es el límite de React sin contexto en el servidor. Moverlos a cliente para que vean el proveedor les quitaría lo de funcionar sin JavaScript, que es una propiedad documentada. Si un día hace falta, la salida es un `RegulaMessages` de servidor con `cache()` de React.
- **Tamaño:** el cambio toca unos 75 componentes. Va por fases (tareas 1 a 3), con un commit por fase y todo en verde entre fases.
- **Peso:** el catálogo entero ocupa 4,3 kB en gzip y va con cualquier componente que tenga textos. Una app lo paga una vez, pero `size-budget.json` lo cuenta en cada componente, así que sus límites suben. Partirlo por componente ahorraría algo a quien use muy pocos, a cambio de un catálogo más difícil de traducir.
- **Nombres de claves:** el catálogo pasa a ser API pública. Un nombre mal elegido cuesta una ruptura después, así que las claves se revisan en la PR antes de fusionar.

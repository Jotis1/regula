# Design

## Context

- `lib/changelog.ts` ya lee los tres `CHANGELOG.md`, une las versiones y las ordena. Lo usa `/changelog/`.
- El MCP solo lee JSON públicos del mismo despliegue. No tiene otra fuente.
- Medido el 2026-12-26: 26 versiones y 38 KB de texto. Desde la 0.16.2, menos de 6 KB.

## Goals / Non-Goals

**Goals:**

- Que un agente sepa qué revisar en una app antes de subirla de versión.
- Una sola fuente: la web, el JSON y el MCP dicen lo mismo.

**Non-Goals:**

- Fichas de versiones antiguas. El MCP sigue enseñando los componentes de la última.
- Migrar el código de la app o buscar qué componentes usa: eso lo hace el agente.
- Cambios que aún no se han publicado.
- Un parámetro para la versión final. Se añade si alguien quiere subir a una intermedia.

## Decisions

### D1. Una herramienta, con la versión obligatoria

`list_changes({ from, component? })` devuelve la última versión, las que rompen algo y, de la más nueva a la más antigua, las entradas de cada una. Dentro de una versión, lo que rompe va primero. `from` acepta lo que se copia de un `package.json`: `0.16.2`, `^0.16.2`, `~0.16.2` o `v0.16.2`. No hace falta que esa versión exista.

Sin paginar: el historial entero cabe. Se descartó meter los cambios en `get_component`, porque repetiría el historial en cada ficha.

### D2. Qué rompe

Una entrada rompe si es `major` o lleva la marca `**Cambio que rompe`, la que ya pide `VER-003`. No se adivina por el texto. Por eso hay que repasar las entradas antiguas y ponerles la marca, sin tocar nada más de lo que dicen. Se marca lo que puede dejar una app sin compilar, sin funcionar o sin datos; un cambio solo de aspecto, no.

La lista `breaking` cuenta todas las versiones posteriores, también con filtro: así un filtro no esconde algo que rompe.

### D3. Filtro por componente

Se queda la entrada entera si nombra el componente como palabra completa. No se exige que vaya entre comillas de código: varias entradas antiguas no las llevan. Un cambio general, como «todos los botones», puede no nombrarlo: la respuesta dice cuántas entradas ha dejado fuera, y la descripción pide mirar también sin filtro antes de actualizar. Un nombre que no está en el catálogo se busca igual, porque pudo existir antes. Si no sale nada, se dicen los más parecidos.

### D4. La versión instalada, no la del rango

`^0.16.2` puede tener instalada la 0.16.4. Las instrucciones piden mirar la de `node_modules` o el archivo de bloqueo, y usar el rango si no se puede.

## Risks / Trade-offs

- **Una entrada antigua sin marcar daría una seguridad falsa.** → Se repasan todas, y la lista de las marcadas se enseña en la PR para revisarla.
- **Las prerreleases hoy se comparan mal entre sí** (`beta.1` y `beta.2` empatan). → Se arregla al reutilizar la comparación, con un test.

# Design

Se han mirado `exports` y `dist` del paquete, el generador de fragmentos (`apps/docs/src/lib/snippets.ts`), `icons-json.ts`, la herramienta `search_icons` y las guías de instalación y de marca.

## D1. Una entrada por componente

`dist` ya lleva un archivo por componente, así que basta una línea en `exports`: `./components/*`. Medido con un prototipo sobre la beta.2, comprimido y sin React:

| Isla | Hoy | Con su entrada |
| --- | --- | --- |
| `Terminal` | unos 400 kB | 24 kB |
| `CopyValue` | unos 400 kB | 35 kB |
| `Terminal` y `CopyValue` | sin medir | 41 kB |
| `HeaderNav` | sin medir | 62 kB |
| `Dropdown` | sin medir | 81 kB |

La causa probable es que Astro usa como punto de entrada de la isla el archivo del que se importa. Si es el índice del paquete, no puede quitar nada.

Descartado:

- **Enseñar a envolver cada componente en un `.tsx`**: funciona, pero es un archivo por componente y se olvida.
- **Una integración de Astro que cambie los imports sola**: más código que mantener para lo mismo.

Con esto, el nombre de cada archivo de `components` pasa a ser público: cambiarlo rompe. Un test comprueba que cada componente del catálogo tiene su entrada y que exporta su nombre.

## D2. Los fragmentos

Solo cambian los de Astro de componentes interactivos. Los que no llevan `client:*` no mandan JavaScript y siguen con la entrada corta. En un `.tsx`, también.

Un test construye una isla del ejemplo de Astro y falla si su JavaScript pasa de un límite, para que no vuelva.

## D3. Los logos

Son una galería más, `logos`, con el nombre de la marca como título y su import de `@jotis-me/assets/logos`. Salen de la misma lista que la página `/icons/logos/`.

## D4. La guía de marca

- `bg-brand-section` es casi negro en oscuro para que una banda a todo el ancho no deslumbre. Con `light-mode` en la banda se conserva el color, que es lo que hicieron los dos agentes.
- Con otro gris, el texto más claro puede quedarse corto: con el oliva de Tailwind, un agente midió 4,25:1 y hacen falta 4,5:1. Al aplicar se miden los grises de Tailwind y se dice cuáles llegan.

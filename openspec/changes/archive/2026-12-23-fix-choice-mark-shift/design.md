# Design

## Context

La etiqueta es `inline-flex` y su línea base sale de la caja. Con la caja vacía, el navegador usa el borde inferior de la caja; con la marca dentro, usa la marca. La marca pasa hoy de `hidden` a visible, así que la línea base cambia y la línea se recoloca.

Medido con Chromium en la 0.15.0, en un `<div>` normal: `Checkbox` baja 1 px y `Radio` 4 px. `Tag` con casilla y `RadioGroup` no se mueven.

Al aplicar se vio que `Table` también lo sufría, porque sus celdas son bloques normales: al marcar «seleccionar todo» la cabecera perdía 1 px y subía la tabla entera, y el botón de opción de una fila bajaba 4,5 px. Se arregla solo con `Checkbox` y `Radio`.

## Goals / Non-Goals

**Goals:**
- Que la línea base sea la misma con y sin marca, arreglado en el componente.

**Non-Goals:**
- Tocar `RadioGroup` y `MultiSelect`. Ocultan la marca igual, pero sus opciones van en columna. `RadioGroup` está medido y no se mueve; en `MultiSelect` no se pudo medir, porque la lista desaparece al elegir.

## Decisions

### D1. Transparente en vez de oculta
La marca está siempre en la caja con `opacity-0` y pasa a `opacity-100` al marcar.

- `visibility: hidden` se descarta: un hijo con `visible` se ve aunque su panel esté oculto con `visibility`.
- `align-top` en la etiqueta se descarta: cambia la posición de las casillas junto a texto en las apps, también sin marcar.

La caja ya es `aria-hidden`, así que un lector de pantalla no nota nada.

### D2. El test mide en un navegador
jsdom no calcula posiciones. El test copia el HTML del componente a un `<div>` sin estilos, lo marca y compara el alto y la posición exactos. `Tag` entra para que no aparezca el mismo fallo ahí.

### D3. Se parte del borrador apartado
Hay un `git stash` con el arreglo y el test, escrito antes de esta propuesta. Se revisa contra las specs antes de usarlo: le falta la selección parcial.

## Risks / Trade-offs

- [Sin marcar, la casilla puede quedar hasta 4 px más abajo que hoy, donde ahora queda ya marcada] → Es el arreglo mismo: los dos estados tienen que coincidir en uno, y se elige el marcado. Entre las capturas aprobadas solo cambia `Table`: su cabecera mide 49 px, y no 50, también sin marcar.
- [Un test o un estilo de una app que busque la marca por `hidden`] → Son clases internas, sin contrato.

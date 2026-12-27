# Diseño

**D1. El arrastre es el de React Aria.** `Tree` ya sabe mover filas, con el dedo y con el teclado, y lo anuncia a un lector de pantalla. No se escribe a mano.

**D2. El componente avisa y no cambia la lista.** `onMove` recibe `{ item, target, position }`: qué se mueve, junto a qué y dónde (`before`, `after` o `inside`). La lista es de la app, que puede guardar o rechazar el cambio. Es lo mismo que hacen `items` y `checked`.

**D3. El asa es un botón de verdad.** Tiene su nombre y su foco. Así no marca la fila y se puede usar con el teclado: Intro para coger, flechas o tabulador para elegir sitio, Intro para soltar y Escape para dejarlo.

**D4. Una carpeta no entra en sí misma.** Ni en lo que lleva dentro. Solo se puede soltar dentro de un elemento con `children`, aunque esté vacío.

**D5. Vale para los dos tipos de árbol.** El asa sale en `default` y en `advanced` si hay `onMove`.

**D6. El asa se ve siempre en táctil.** Con ratón sale al pasar por la fila, como ahora. En una pantalla táctil no hay «pasar por encima».

## Riesgos

- El peso. Medido: el arrastre suma 28 kB a los 62 de `TreeView`. Por eso se carga aparte, solo con `onMove`: quien no mueve paga unos 5 kB, y quien mueve ve aparecer el asa un instante después. Aprobado el 2026-12-27.

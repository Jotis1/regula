---

name: PieChart
description: "Gráfica circular o de dónut para el reparto de un total. Cada porción se mira al pasar y se fija al pulsar."
interactive: true
---

**Props.** `data` [{`name`, `value`, `color`?}], `size` (200), `hole` (0-0,9; 0,6 por defecto), `center` (texto en el hueco, como el total), `empty`, `format`, `legend`, `selected`/`defaultSelected`/`onSelect`, `interactive` y `aria-label`.

**Reglas.** Se ven seis porciones como mucho, cada una con su color. Con más, quedan las cinco mayores y el resto se junta solo en «Otros», en gris. Si las que sobran traen todas su `color`, no se junta nada. La lista de la derecha lleva el nombre, el valor y el porcentaje de cada una: el color solo no basta. Quítala (`legend={false}`) solo si esos datos están al lado.

**Otros.** Al pulsar «Otros» se abre: sus porciones llenan el anillo y la lista, con su porcentaje del total. Se vuelve con «Volver» o con Escape. Abrir no llama a `onSelect`. Fijar una de dentro da su posición en `data`, y si `selected` señala una de dentro, la gráfica sale ya abierta. Con `legend={false}` se vuelve tocando el centro o fuera.

**Interacción.** Al pasar por una porción o por su fila, las demás se apagan y el centro enseña su valor. Al pulsar se queda fija, y `onSelect` recibe su posición, o `null` al soltarla. Con el hueco pequeño (`hole` menor de 0,5) el dato sale en una burbuja.

**Formato.** `format` acepta las opciones de `Intl.NumberFormat` (`{ style: "currency", currency: "EUR" }`) o una función. Desde una página de servidor de Next.js o en una isla de Astro usa el objeto: una función no llega al navegador. Sin `format`, los números salen con los separadores del idioma del catálogo.

**Solo el dibujo.** `interactive={false}` quita el recorrido, la selección y el foco: para maquetas, papel o una miniatura.

**Accesibilidad.** Cada fila de la lista es un botón. Sin lista, el dibujo recibe el foco y se recorre con las flechas; Intro fija y Escape suelta. Los valores van también en una tabla solo para lectores. Pasa en `aria-label` qué reparte ("Gasto de octubre por categoría"); por defecto dice "Gráfica circular".

**Detalles.** En un hueco más estrecho que `size`, encoge, y el texto del centro se reduce hasta caber. Sin datos, o con todo a cero, sale un anillo gris con «Sin datos», o lo que pases en `empty`. Con `hole={0}` es una tarta; con un solo dato, un anillo entero. Sin JavaScript se ve el dibujo completo, sin botones que no harían nada. La gráfica reserva su alto: la página no salta al activarse. Los cambios de datos y lo que se selecciona se animan en 260 ms, o son inmediatos con movimiento reducido.

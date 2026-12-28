# Diseño

## De dónde salen

Del código, como las props: el mismo programa de TypeScript que ya lee cada componente. Así un tipo nuevo sale solo y no se queda viejo. No se escribe nada a mano en las fichas.

Entran los tipos que el paquete exporta y que aparecen en las props, y los que aparecen dentro de esos. Cada uno sale una vez, en el orden en que se encuentra, también si se contiene a sí mismo, como `TreeItem`.

- Un objeto: una tabla con sus campos, como la de las props.
- Una unión de varios, como `TerminalItem`: una línea con lo que admite, y cada parte con su enlace.
- Una lista de valores, como `BadgeColor`: sale cuando la tabla solo dice su nombre. Si la tabla ya enseña los valores, no.
- Los textos de `labels`: salen como los demás, porque la tabla solo dice el nombre de su tipo.
- Uno que ya es las props de otro componente, como `AvatarProps`: un enlace a la página de ese componente.

Un campo sin descripción hace fallar la comprobación, como ya pasa con las props.

## Cómo se ve

Reutiliza la tabla de props y, en estrecho, su lista plegable. Cada tipo tiene su encabezado con ancla. En el índice de la página entra el apartado, no cada tipo. Si un componente tiene muchos, el apartado sigue siendo uno, sin pestañas.

## El MCP

`types` es una lista nueva en la ficha, vacía si no hay ninguno. Añadir un campo no rompe a quien ya la usa, así que el contrato sube a 0.9.0. Se mide cuánto crece la ficha más grande: si llega al doble, se para y se pregunta.

## Los fragmentos

Va en una constante lo que ocupa más de una línea y tiene un tipo del paquete. Un objeto corto se queda dentro. La constante va encima del componente, con `import { Table, type TableColumn }`. Un test compila todos los fragmentos, para que ninguno enseñe un campo que no existe. Para eso no pueden nombrar nada que no esté escrito en ellos: el estado va con su `useState`, y las funciones, con un `console.log`.

En Astro, los iconos, las funciones y los componentes dentro de una prop no pasan de un `.astro` a React. En esos casos, el fragmento de Astro monta el de Next.js como un componente propio.

## D1. La pantalla de la receta es de verdad

Está hecha con componentes de Regula y se pinta en el servidor, sin JavaScript. Así sigue el tema, se adapta al móvil y no se queda vieja como una captura. No se puede usar: es un dibujo, con un nombre accesible que dice qué es, y sus botones no reciben el foco.

Va justo debajo del título, antes del texto. El texto habla de ella: «Aquí es lo que queda por gastar».

Descartado: una captura, que habría que rehacer con cada cambio de un componente y en cada tema; y un ejemplo que se pueda tocar, porque pesa y la receta va de qué se ve, no de cómo responde.

## D2. Un caso distinto por receta

Cada una lleva un caso creíble de un oficio distinto, como los dibujos de las normas, y el mismo en toda la página. Sin clientes ni opiniones inventados.

## D3. El índice de las normas

Enseña el título corto, sin el código, que ya está junto a cada norma. Los de composición empiezan por «Cuando...»: se enseña lo que va detrás de la coma. Si no cabe en dos líneas, se corta ahí.

## D4. Páginas largas

El historial enseña abiertas las tres últimas versiones. Las demás son una línea que se abre, con su número y cuántos cambios trae. Un enlace a una versión la abre. Buscar en la página con el navegador también encuentra lo cerrado, con `hidden="until-found"` donde exista.

En la lista de componentes solo cambia el móvil. En un ordenador sirve ver todas las vistas previas seguidas.

## Riesgos

- Diez pantallas son diez sitios más que revisar cuando cambia un componente → Entran en las capturas que ya compara el CI.
- El peso de las páginas sube → El límite de cada una ya lo vigila `check:weight`.

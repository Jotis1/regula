## D1. La pantalla de la receta es de verdad

Está hecha con componentes de Regula y se pinta en el servidor, sin JavaScript. Así sigue el tema, se adapta al móvil y no se queda vieja como una captura. No se puede usar: es un dibujo, con un nombre accesible que dice qué es, y sus botones no reciben el foco.

Va justo debajo del título, antes del texto. El texto habla de ella: «Aquí es lo que queda por gastar».

Descartado: una captura, que habría que rehacer con cada cambio de un componente y en cada tema; y un ejemplo que se pueda tocar, porque pesa y la receta va de qué se ve, no de cómo responde.

## D2. Un caso distinto por receta

Cada una lleva un caso creíble de un oficio distinto, como los dibujos de las normas, y el mismo en toda la página. Sin clientes ni opiniones inventados.

## D3. El índice de las normas

Enseña el título corto, sin el código, que ya está junto a cada norma. Las que no caben en dos líneas llevan en su YAML un título corto, `short`, solo para el índice: «Deshacer o preguntar». Cortar por la coma los de composición, que empiezan por «Cuando...», dejaba frases sin sentido, como «Quítalo». `/standards.json` y el MCP no lo dan.

## D4. Los iconos, sin nombre debajo

La propuesta era enseñar el nombre entero. Jotis lo cambió el 2026-12-30: en la galería se busca un dibujo para usarlo, y el nombre solo hace falta al copiarlo. Se queda en `title`, en el nombre accesible y en el panel. Las banderas, los logos, los pagos, los archivos y los cursores lo conservan.

## D5. Páginas largas

El historial enseña abiertas las tres últimas versiones. Las demás son una línea que se abre, con su número y cuántos cambios trae. Un enlace a una versión la abre. Es un `<details>` del navegador: funciona sin JavaScript y, donde el navegador lo admite, buscar en la página también abre lo cerrado.

En la lista de componentes solo cambia el móvil: las tarjetas van sin descripción, con su imagen y su nombre. Se probó con los grupos cerrados y Jotis lo descartó el 2026-12-30: los componentes son lo que la web enseña, y no se veía ninguno al entrar.

## Riesgos

- Diez pantallas son diez sitios más que revisar cuando cambia un componente → Entran en las capturas que ya compara el CI.
- El peso de las páginas sube → El límite de cada una ya lo vigila `check:weight`.

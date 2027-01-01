# Design

No hay pantallas nuevas. Se usan los componentes que ya existen y, para las capturas, la pieza interna `Screen` de los otros marcos.

## D1. `w-full` en la raíz

Una caja con `@container` no cuenta el ancho de su contenido. Si su padre no la estira (`items-center`, una fila flex), se queda sin ancho. Otros, como `Banner` o `PageHeader`, ya llevan `w-full`, y es el mismo arreglo.

- Un test recorre **todos** los componentes dentro de una columna centrada de 800 px y falla si alguno mide menos que su contenido. Así sale también el que no hemos visto: `TeamMemberCard` tiene la misma raíz y no está medido.
- En una fila flex, `w-full` puede cambiar el reparto. Se miran las capturas de la web y se prueban dos tarjetas juntas en una fila.
- `className` sigue mandando: con `w-80`, mide eso.

## D2. Capturas en `BrowserFrame`

`BKG-003` las prohibía por tres motivos: se quedan viejas, no siguen el tema y se ven borrosas. Los dos últimos los resuelven `srcDark` y el doble de píxeles, que es lo que ya se pide en un portátil. El primero vale igual para los dos marcos, así que no justifica tratarlos distinto. Lo decidió Jotis el 2027-01-01.

- **La norma recomienda y no prohíbe**, y vale igual para los cuatro marcos. Pasa de `must` a `should`. Recomienda componentes reales, porque siempre están al día.
- **Si va una captura, dice qué cuidar**: una para cada tema, si lo que enseña tiene los dos; el doble de píxeles que su hueco, para que no se vea borrosa; y renovarla cuando cambie la pantalla, mejor con un script que a mano.
- **La imagen se adapta al ancho y conserva su proporción.** En los otros marcos el hueco tiene proporción fija y la imagen lo llena; el navegador no tiene, y sin `height` mediría 0. Con `height`, se recorta por abajo.
- Con `theme="dark"` se ve `srcDark`.

## D3. La barra sin dirección

Sin `url`, la barra sale con su forma y sin texto ni candado. La zona de contenido usa la dirección como nombre para un lector de pantalla: sin ella usa `alt`, y si tampoco lo hay, no lleva nombre. No se inventa un texto, porque habría que traducirlo.

## D4. El README de npm

`bun add --exact @jotis-me/react@beta`, con una frase sobre cómo se vuelve a la estable: `bun add` sin `@beta`. Al proponerlo se creía que `bun update --latest` también volvía; medido con Bun 1.5.0, no mueve la beta. El README solo cambia en npm al publicar. Un test falla si la versión es previa y el README instala sin su etiqueta, y también al revés: así la 1.0.0 no sale pidiendo la beta.

La web instala siempre la última estable y dice aparte cómo pedir la beta (Jotis, 2027-01-01): quien llega no tiene por qué probar una versión sin terminar. La portada sigue copiando el README, sin su etiqueta.

## D5. Las comprobaciones

`\r?\n` al buscar los bloques de código, `workspaces ?? []` al leer los nombres, y Turbo solo si hay `workspaces`. Cada una con su test.

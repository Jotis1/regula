# Las versiones importantes llevan nombre e imagen

## Why

El historial es solo texto, y una versión importante se ve igual que una de arreglos. «1.4.0» no dice de qué va. Un nombre y una imagen, como hace Minecraft con «The Nether Update», lo dicen de un vistazo.

## What Changes

- **Nombre**: una versión importante se llama «The ... Update». La primera es la 1.0.0-beta.0, «The Beta Update». La 1.0.0 será «The Launch Update».
- **Imagen**: en el historial, debajo del número de su versión, una franja a todo el ancho y poco alta con el nombre, una frase y un dibujo hecho con componentes de Regula. Se pliega con la versión, y entonces el nombre queda junto al número.
- **La portada** dice el nombre en su aviso de la última versión.
- **La imagen al compartir** `/changelog/` es la de la última versión con nombre de esa página.
- **El índice «En esta página»** deja de enseñar su propia barra de desplazamiento. En `/changelog/0.x/` no cabe, y al cambiar de versión la barra aparecía de golpe.
- **«Cambio que rompe» se dice una vez.** En una versión mayor, el apartado ya se llama «Cambios que rompen» y la entrada empezaba igual.
- **Cuándo**: solo si se puede decir de qué va la versión en una o dos palabras. El resto sigue como ahora. Las versiones 0.x no llevan.

## Capabilities

### Modified Capabilities

- `docs-site`: nombre e imagen de las versiones importantes en el historial, en la portada y al compartir, y el índice de la página sin barra.

## Impact

- `apps/docs`: página del historial, aviso de la portada, imagen de Open Graph y textos en los dos idiomas.
- Los paquetes no cambian: no hace falta publicar otra versión.

## Out of scope

- **Poner nombre a las versiones 0.x.** Nadie va a leer las antiguas.
- **Una imagen al compartir por versión.** Los enlaces son `/changelog/#v1.0.0`, y lo que va detrás de `#` no llega al servidor: todas las versiones de una página comparten imagen. Haría falta una página por versión.
- **El nombre en `/changes.json` y en el MCP.** A un agente le sirve el número.
- **Imágenes con movimiento.**

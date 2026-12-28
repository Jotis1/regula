---

name: VideoPlayer
description: "Reproductor de vídeo 16:9 con botón central, barra de controles, tiempo, volumen y pantalla completa."
interactive: true
---

**Props.** `src`, `poster`, `tracks` (subtítulos), `duration` (si no hay `src`, para maquetas). Esquinas `radius-xl`; controles blancos sobre degradado negro.

**Excepción de color.** Los controles van en blanco y negro fijos en ambos temas: están sobre el vídeo, no sobre la interfaz, y deben leerse sobre cualquier imagen.

**El vídeo entero.** Un vídeo que no es 16:9 se ve sin recortar, con negro en lo que sobra, también en pantalla completa. En un iPhone, la pantalla completa es la del sistema. Si el vídeo no carga, sale un aviso en lugar del botón del centro.

**Subtítulos.** `tracks` es una lista de ficheros WebVTT ({`src`, `lang`, `label`}), del mismo sitio que la página. Empiezan apagados; su botón pasa de una pista a otra y a ninguna. Se pintan por encima de los controles.

**Controles.** Mientras se reproduce, se esconden a los 3 segundos sin usarlos. Vuelven al mover el puntero, al tocar el vídeo (ese primer toque no lo para) o al llegar con Tab, y con el foco del teclado dentro se quedan. En pausa están siempre.

**Accesibilidad.** El botón grande del centro es un atajo para el ratón: con teclado se usa el de la barra, que hace lo mismo, y así un lector de pantalla no oye dos "Reproducir". La barra de posición se lee como "1:05 de 4:12".

**Ampliación sobre la guía.** `labels` sustituye sus textos (Reproducir, Pausa, Posición, Silenciar, Activar sonido, Pantalla completa, Salir de pantalla completa, Subtítulos, el aviso de que no carga y el de la posición).

**Tamaños (`size`).** Los del Figma, que cambian la barra de acciones; los botones llevan 8px de relleno e iconos de 16:
- `sm` (320 × 180): reproducir, volumen y pantalla completa, sin barra de progreso. Esquinas `radius-lg`.
- `md` (560 × 315): reproducir, tiempo transcurrido, progreso, tiempo que queda (`-08:24`), volumen y pantalla completa. Esquinas `radius-lg`.
- `lg` (720 × 405): como `md`, con un control de volumen deslizante y el botón de velocidad (1x, 1.25x, 1.5x, 2x, 0.5x). Si es estrecho, el volumen se queda en su botón, y después se quita el tiempo que queda. Esquinas `radius-xl`.

**Sin tamaño.** Sin `size`, el reproductor de siempre. El ancho lo pone quien lo usa: el alto sigue la proporción 16:9. `labels` acepta también `volume` y `speed`.

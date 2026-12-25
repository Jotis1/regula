// El movimiento de los componentes (STA-003): 100 ms al pulsar, 200 al elegir, 260 al entrar o al cambiar un dato y 160
// al salir, siempre con la misma curva. Todo va con `motion-safe`: con movimiento reducido, el cambio es inmediato.

/**
 * Botón que cede al pulsarlo. Mientras está encogido, un pseudoelemento conserva la zona que se pulsa: sin él, un clic
 * en el borde se pierde. Va en porcentaje porque lo que encoge crece con el tamaño. El que abre un panel (`aria-expanded`)
 * no encoge: el panel toma su sitio del botón y, si lo mide encogido, se queda desplazado.
 */
export const PRESS =
	"transition-[color,background-color,scale] duration-100 ease-linear motion-safe:not-disabled:not-aria-disabled:not-[[aria-expanded]]:active:scale-97 motion-safe:active:after:absolute motion-safe:active:after:-inset-[2%] motion-safe:active:after:content-['']";

/**
 * Panel flotante: sale de quien lo abre y vuelve hacia él. Se desplaza y no cambia de tamaño: React Aria mide las opciones
 * al abrir para dejar a la vista la elegida, y con el panel encogido desplazaba la página, que cierra la lista.
 */
export const FLOAT =
	"data-entering:opacity-0 data-exiting:pointer-events-none data-exiting:opacity-0 data-[placement=bottom]:data-entering:-translate-y-1 data-[placement=bottom]:data-exiting:-translate-y-1 data-[placement=top]:data-entering:translate-y-1 data-[placement=top]:data-exiting:translate-y-1 data-[placement=left]:data-entering:translate-x-1 data-[placement=left]:data-exiting:translate-x-1 data-[placement=right]:data-entering:-translate-x-1 data-[placement=right]:data-exiting:-translate-x-1 motion-safe:transition-[opacity,translate] motion-safe:duration-160 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";

/**
 * Atributos de lo plegado: fuera del foco y del lector desde que empieza a cerrarse. `aria-hidden` sobra en un navegador,
 * pero los tests de las apps corren en jsdom, que no entiende `inert`.
 */
export const folded = (open: boolean) => (open ? {} : { inert: true, "aria-hidden": true });
/** Lo que se pliega: `FOLD` por fuera, `FOLD_INNER` dentro, y `_OPEN` en los dos cuando está abierto. */
export const FOLD =
	"grid grid-rows-[0fr] motion-safe:transition-[grid-template-rows] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";
export const FOLD_OPEN = "grid-rows-[1fr]";
export const FOLD_INNER = "min-h-0 min-w-0 overflow-hidden";
// Recorta solo mientras se mueve: abierto del todo, el anillo de foco y las sombras se ven enteros
export const FOLD_INNER_OPEN =
	"overflow-visible motion-safe:transition-[overflow] motion-safe:transition-discrete motion-safe:delay-260 motion-safe:duration-0";

/** Lo mismo para un `<details>` con `group/disclosure`, sin JavaScript. */
export const FOLD_DETAILS =
	"details-content:grid details-content:grid-rows-[0fr] open:details-content:grid-rows-[1fr] motion-safe:details-content:transition-[grid-template-rows,content-visibility] motion-safe:details-content:transition-discrete motion-safe:details-content:duration-260 motion-safe:details-content:ease-[cubic-bezier(.2,.7,.2,1)]";
export const FOLD_DETAILS_INNER =
	"min-h-0 min-w-0 overflow-hidden group-open/disclosure:overflow-visible motion-safe:group-open/disclosure:transition-[overflow] motion-safe:group-open/disclosure:transition-discrete motion-safe:group-open/disclosure:delay-260 motion-safe:group-open/disclosure:duration-0";

/** Barra o arco que avanza hasta su valor nuevo. */
export const ADVANCE =
	"motion-safe:transition-[width,left,opacity,stroke-dasharray] motion-safe:duration-260 motion-safe:ease-[cubic-bezier(.2,.7,.2,1)]";

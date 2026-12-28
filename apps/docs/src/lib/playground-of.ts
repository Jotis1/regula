// Apart from `playground.ts`, which goes to the browser: here are the starts of all the components, and a page needs one.
import { controlsOf, type Playground, type Start } from "./playground";
import type { PropRow } from "./props";
import { STARTS } from "./starts/index";

/** El playground de un componente, o `undefined` si no tiene punto de partida o no hay nada que mover. */
export function playgroundOf(
	name: string,
	rows: PropRow[],
	opts: { interactive: boolean; dark: boolean; types?: Record<string, string> },
): Playground | undefined {
	// Los pares de ejemplo se pintan en el servidor: no viajan en las props de la isla
	const { examples: _examples, ...start } = STARTS[name] ?? {};
	if (!STARTS[name]) return undefined;
	const controls = controlsOf(rows, start.tweaks, start.props, start.children);
	// Sin controles de las props (los controles de contenido llegan con el módulo del componente) no hay ejemplo
	if (!controls.length && !hasContentTweaks(start)) return undefined;
	return { name, start, controls, ...opts };
}

/** Un componente cuyos controles son solo de contenido preparado (los pone su módulo de cliente). */
const hasContentTweaks = (start: Start) =>
	Object.values(start.tweaks ?? {}).some((x) => x.kind === "content");

/** Puntos de partida de cada componente, repartidos por grupos en `./starts/`. */
export { STARTS };

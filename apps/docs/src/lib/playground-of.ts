// Apart from `playground.ts`, which goes to the browser: here are the starts of all the components, and a page needs one.
import { controlsOf, type Playground, type Start } from "./playground";
import type { PropRow } from "./props";
import { STARTS } from "./starts/index";

/** The playground of a component, or `undefined` if it has no start or there is nothing to move. */
export function playgroundOf(
	name: string,
	rows: PropRow[],
	opts: { interactive: boolean; dark: boolean; types?: Record<string, string> },
): Playground | undefined {
	// The example pairs are painted on the server: they do not travel in the props of the island
	const { examples: _examples, ...start } = STARTS[name] ?? {};
	if (!STARTS[name]) return undefined;
	const controls = controlsOf(rows, start.tweaks, start.props, start.children);
	// Without controls from the props (the content controls arrive with the module of the component) there is no
	// example
	if (!controls.length && !hasContentTweaks(start)) return undefined;
	return { name, start, controls, ...opts };
}

/** A component whose controls are only of prepared content (its client module sets them). */
const hasContentTweaks = (start: Start) =>
	Object.values(start.tweaks ?? {}).some((x) => x.kind === "content");

/** Starts of each component, split by groups in `./starts/`. */
export { STARTS };

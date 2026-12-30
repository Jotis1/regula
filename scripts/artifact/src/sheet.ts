// Sheet of the artifact (design D6): Tailwind v4 compiles @jotis-me/react/styles.css (tokens, theme, fonts and the
// classes of `dist`) plus the utilities of the site's own examples, which the bundle publishes in `Jotis.previews`.
import { join } from "node:path";
import { compile } from "@tailwindcss/node";
import { Scanner } from "@tailwindcss/oxide";
import { DOCS } from "./paths";

const EXAMPLES = join(DOCS, "src/features/visual");

/**
 * Compatibility with the designs made with the guide (decision of 6.1): they wrap their content in `.jm-root`, which in
 * the guide's sheet gave font, colour, smoothing and `box-sizing`. The same rules are kept.
 */
export const JM_ROOT = `/* Contenedor de los diseños (compatibilidad con la guía) */
.jm-root, .jm-root * { box-sizing: border-box; }
.jm-root { font-family: var(--font-body); color: var(--text-primary); -webkit-font-smoothing: antialiased; }
`;

// The artifact sets the dark theme with `data-theme="dark"`; the apps, with `.dark-mode`
// A light piece inside a dark one turns `dark:` off: `data-theme="light"` on a container (in the apps, `.light-mode`).
// The one on `<html>` does not count: the viewer puts it on the root for its light theme and a dark container must stay
// dark.
export const DARK_VARIANT =
	'@custom-variant dark (&:where(.dark-mode, .dark-mode *, [data-theme="dark"], [data-theme="dark"] *):not(:where(.light-mode, .light-mode *, [data-theme="light"]:not(:root), [data-theme="light"]:not(:root) *)));';

export async function buildSheet(): Promise<string> {
	// `source(none)`: no automatic detection; only the declared sources (the ones of styles.css and the examples)
	const input = [
		'@import "tailwindcss" source(none);',
		// `theme(static)`: every variable of the theme is declared, also the ones no component uses (the whole type
		// scale and the three families), so a design can write `var(--text-display-2xl)`
		'@import "@jotis-me/react/styles.css" theme(static);',
		`@source "${EXAMPLES.replaceAll("\\", "/")}";`,
		DARK_VARIANT,
	].join("\n");
	const compiler = await compile(input, { base: join(import.meta.dirname, ".."), onDependency: () => {} });
	const candidates = new Scanner({ sources: compiler.sources }).scan();
	let css = compiler.build(candidates);
	// The dark values of the tokens: the same block for the two selectors
	css = css.replace(/(^|\n)(\s*)\.dark-mode\s*\{/g, '$1$2.dark-mode, [data-theme="dark"] {');
	// And the light ones back, for the light container inside a dark one
	css = css.replace(/(^|\n)(\s*)\.light-mode\s*\{/g, '$1$2.light-mode, [data-theme="light"] {');
	// The fonts live in `project/fonts/`; the sheet, in `project/components/`
	css = css.replace(/url\((["']?)\.\/fonts\//g, "url($1../fonts/");
	return `${css}\n${JM_ROOT}`;
}

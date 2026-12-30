// Bundle of the artifact (design D6): @jotis-me/react compiled as ONE classic script that reads React from
// `window.React`/`window.ReactDOM` (the artifact loads React 18) and assigns `window.Jotis`.
import { join } from "node:path";
import type { BunPlugin } from "bun";
import { NAMESPACE } from "./paths";

/** `react`, `react-dom` and `react/jsx-runtime` resolved against the globals; the JSX runtime, over createElement. */
const reactGlobals: BunPlugin = {
	name: "react-globals",
	setup(build) {
		build.onResolve({ filter: /^react(-dom)?(\/.*)?$/ }, (args) => ({
			path: args.path,
			namespace: "react-global",
		}));
		build.onLoad({ filter: /.*/, namespace: "react-global" }, (args) => {
			if (args.path === "react/jsx-runtime" || args.path === "react/jsx-dev-runtime")
				return {
					loader: "js",
					contents: `const R = require("react");
function jsx(type, props, key) { return R.createElement(type, key === undefined ? props : Object.assign({}, props, { key: key })); }
module.exports = { jsx: jsx, jsxs: jsx, jsxDEV: jsx, Fragment: R.Fragment };`,
				};
			if (args.path.startsWith("react-dom"))
				return { loader: "js", contents: "module.exports = window.ReactDOM;" };
			// React 19 blocks `javascript:` links and React 18 does not. The browser ignores spaces and line breaks in it
			if (args.path === "react")
				return {
					loader: "js",
					contents: String.raw`const R = window.React;
const unsafe = (href) => /^javascript:/i.test(String(href).replace(/[\x00-\x20]/g, ""));
function createElement(type, props) {
	const args = Array.from(arguments);
	if (typeof type === "string" && props && props.href != null && unsafe(props.href)) args[1] = Object.assign({}, props, { href: undefined });
	return R.createElement.apply(R, args);
}
module.exports = Object.assign({}, R, { createElement: createElement });`,
				};
			throw new Error(`Import de React sin global: ${args.path}`);
		});
	},
};

/** First line that the Design System type reads: format, namespace and the list of the catalogue. */
export function bundleHeader(components: readonly string[]): string {
	const meta = { format: 4, namespace: NAMESPACE, components: components.map((name) => ({ name })) };
	return `/* @ds-bundle: ${JSON.stringify(meta)} */`;
}

export async function buildBundle(components: readonly string[]): Promise<string> {
	const result = await Bun.build({
		entrypoints: [join(import.meta.dirname, "entry.ts")],
		format: "iife",
		target: "browser",
		minify: true,
		define: { "process.env.NODE_ENV": '"production"' },
		plugins: [reactGlobals],
	});
	if (!result.success) throw new AggregateError(result.logs, "No compila el bundle del artefacto");
	const [output] = result.outputs;
	if (!output) throw new Error("El bundle no tiene salida");
	// The type forbids literal `</script` and `<!--` in the bundle (it is injected in a <script>)
	const code = (await output.text()).replace(/<\/script/gi, "<\\/script").replace(/<!--/g, "<\\!--");
	return `${bundleHeader(components)}\n${code}`;
}

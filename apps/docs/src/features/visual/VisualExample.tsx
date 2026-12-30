// Island of a component's example (component page, /visual/ and previews). It only loads the file in
// src/features/visual/examples/ that exports it, not the whole registry: each file is its own chunk of JS (design D11).
// The server waits for the `lazy` and paints the same HTML as before.
import { type ComponentType, type LazyExoticComponent, lazy, Suspense } from "react";
import { EXAMPLE_FILES } from "./example-files";

const files = import.meta.glob<Record<string, ComponentType>>("./examples/*.tsx");

// One `lazy` per name, created once: if it were created in every render, React would suspend again without end
const cache = new Map<string, LazyExoticComponent<ComponentType>>();

function exampleOf(name: string) {
	const file = EXAMPLE_FILES[name];
	const load = file ? files[`./examples/${file}.tsx`] : undefined;
	if (!load) return undefined;
	let Example = cache.get(name);
	if (!Example) {
		Example = lazy(async () => {
			const mod = await load();
			const component = mod[`${name}Example`];
			if (!component) throw new Error(`${file}.tsx no exporta ${name}Example`);
			return { default: component };
		});
		cache.set(name, Example);
	}
	return Example;
}

export function VisualExample({ name }: { name: string }) {
	const Example = exampleOf(name);
	return Example ? (
		<Suspense fallback={null}>
			<Example />
		</Suspense>
	) : null;
}

// Island of a component's example (component page, /visual/ and previews). It only loads the file in
// src/features/visual/examples/ that exports it, not the whole registry: each file is its own chunk of JS (design D11).
// The server waits for the `lazy` and paints the same HTML as before.
import { type ComponentType, type LazyExoticComponent, lazy, Suspense } from "react";
import { InLang } from "../../components/InLang";
import type { Lang } from "../../lib/i18n";
import { EXAMPLE_FILES } from "./example-files";

const files = {
	es: import.meta.glob<Record<string, ComponentType>>("./examples/*.tsx"),
	// In English, only the ones that a public page shows
	en: import.meta.glob<Record<string, ComponentType>>("./examples/*-compositions.tsx", { query: "?en" }),
};

// One `lazy` per name, created once: if it were created in every render, React would suspend again without end
const cache = new Map<string, LazyExoticComponent<ComponentType>>();

function exampleOf(name: string, lang: Lang) {
	const file = EXAMPLE_FILES[name];
	const load = file ? files[lang][`./examples/${file}.tsx`] : undefined;
	if (!load) return undefined;
	const key = `${lang}/${name}`;
	let Example = cache.get(key);
	if (!Example) {
		Example = lazy(async () => {
			const mod = await load();
			const component = mod[`${name}Example`];
			if (!component) throw new Error(`${file}.tsx no exporta ${name}Example`);
			return { default: component };
		});
		cache.set(key, Example);
	}
	return Example;
}

export function VisualExample({ name, lang = "es" }: { name: string; lang?: Lang }) {
	const Example = exampleOf(name, lang);
	return Example ? (
		<Suspense fallback={null}>
			<InLang lang={lang}>
				<Example />
			</InLang>
		</Suspense>
	) : null;
}

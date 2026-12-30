import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";
import { COMPOSITIONS } from "../src/features/visual/compositions";
import { EXAMPLE_FILES } from "../src/features/visual/example-files";
import { CARD_HEIGHTS, DARK_PREVIEWS, visualExamples } from "../src/features/visual/registry";
import { catalogComponents } from "../src/lib/catalog";

// The examples registry is the source of the tile of each component (height and theme): the approved screenshots
// and the previews of the generated artifact come from it, without reading the guide.
describe("registro de ejemplos", () => {
	const catalog = [...catalogComponents()].sort();
	// The compositions (design D7) are also entries of the registry, without being components of the catalogue
	const entries = [...catalog, ...COMPOSITIONS.map((c) => c.name)].sort();

	it("tiene un ejemplo por componente del catálogo y por composición, ni más ni menos", () => {
		expect(Object.keys(visualExamples).sort()).toEqual(entries);
	});

	it("tiene el alto de la tarjeta de cada componente del catálogo, ni más ni menos", () => {
		expect(Object.keys(CARD_HEIGHTS).sort()).toEqual(entries);
		for (const [name, h] of Object.entries(CARD_HEIGHTS))
			expect(Number.isInteger(h) && h > 0, `${name}: ${h}`).toBe(true);
	});

	it("solo marca como oscuras vistas previas de componentes del catálogo", () => {
		expect([...DARK_PREVIEWS].filter((n) => !catalog.includes(n))).toEqual([]);
	});

	it("cada ejemplo tiene su fichero en example-files.ts, y ese fichero exporta <Nombre>Example (design D11)", async () => {
		expect(Object.keys(EXAMPLE_FILES).sort()).toEqual(Object.keys(visualExamples).sort());
		for (const [name, file] of Object.entries(EXAMPLE_FILES)) {
			const mod = (await import(`../src/features/visual/examples/${file}.tsx`)) as Record<
				string,
				unknown
			>;
			expect(mod[`${name}Example`], `${file}.tsx → ${name}Example`).toBe(visualExamples[name]);
		}
	});

	it("la isla VisualExample no importa el registro entero", () => {
		const src = readFileSync(
			new URL("../src/features/visual/VisualExample.tsx", import.meta.url),
			"utf8",
		);
		expect(src).not.toContain('from "./registry"');
		expect(src).not.toContain('from "./examples/');
	});
});

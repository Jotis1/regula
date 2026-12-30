// The SVGs of third-party logos that scripts/import-logos.ts saves in assets/logos/ (design D7 of add-minor-variants).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";
import { slugOf } from "../scripts/import-logos.ts";

const dir = join(import.meta.dirname, "../assets/logos");
const sets = ["app", "integration", "social"] as const;
const files = Object.fromEntries(
	sets.map((s) => [s, readdirSync(join(dir, s)).filter((f) => f.endsWith(".svg"))]),
) as Record<(typeof sets)[number], string[]>;
const read = (set: string, f: string) => readFileSync(join(dir, set, f), "utf8");
const figma = JSON.parse(readFileSync(join(dir, "figma.json"), "utf8")) as Record<
	string,
	{ items: [string, string, number, number][] }
>;

describe("logos de terceros (assets/logos)", () => {
	it("232 de apps, 16 integraciones y 34 sociales, estas dos en color y en gris", () => {
		expect(files.app).toHaveLength(232);
		expect(files.app.some((f) => f.endsWith("-gray.svg"))).toBe(false);
		for (const [set, n] of [
			["integration", 16],
			["social", 34],
		] as const) {
			const color = files[set].filter((f) => !f.endsWith("-gray.svg"));
			expect(color, set).toHaveLength(n);
			for (const f of color)
				expect(files[set], `${set}/${f}`).toContain(f.replace(".svg", "-gray.svg"));
		}
	});

	it("los nombres salen de figma.json: los mismos ficheros, ni más ni menos", () => {
		for (const set of sets) {
			const expected =
				figma[set]?.items.map(([name, category]) => `${slugOf(set, name, category)}.svg`) ?? [];
			expect([...files[set]].sort(), set).toEqual([...expected].sort());
		}
		// The two «swift» of the Figma: the language and the payment network
		expect(files.app).toContain("swift.svg");
		expect(files.app).toContain("swift-payments.svg");
	});

	it("cada SVG tiene viewBox y tamaño, y ningún resto del exportador de Figma", () => {
		for (const set of sets)
			for (const f of files[set]) {
				const svg = read(set, f);
				expect(svg, `${set}/${f}`).toMatch(
					/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="\d+" height="\d+" viewBox="[\d. ]+"/,
				);
				expect(svg, `${set}/${f}`).not.toMatch(/foreignObject|data-figma|style="mask-type/);
			}
	});

	it("los ids no se repiten entre logos y cada referencia apunta a un id del mismo fichero", () => {
		const all = new Map<string, string>();
		for (const set of sets)
			for (const f of files[set]) {
				const svg = read(set, f);
				const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1] as string);
				for (const id of ids) {
					expect(all.get(id), `${id} en ${set}/${f} y en ${all.get(id)}`).toBeUndefined();
					all.set(id, `${set}/${f}`);
				}
				for (const m of svg.matchAll(/url\(#([^)]+)\)|href="#([^"]+)"/g))
					expect(ids, `${set}/${f}`).toContain(m[1] ?? m[2]);
			}
	});

	it("los grises de un solo color pintan con currentColor", () => {
		for (const set of ["integration", "social"] as const) {
			const grays = files[set].filter((f) => f.endsWith("-gray.svg"));
			const mono = grays.filter((f) => read(set, f).includes("currentColor"));
			// All the social ones; in integrations, all but the odd one with two shades of grey
			if (set === "social") expect(mono).toHaveLength(grays.length);
			else expect(mono.length).toBeGreaterThanOrEqual(grays.length - 2);
		}
	});
});

describe("insignias de tienda (assets/logos/store, complete-figma-coverage 9.5)", () => {
	const store = readdirSync(join(dir, "store")).filter((f) => f.endsWith(".svg"));
	it("cinco tiendas, en relleno y en contorno, a 40 de alto", () => {
		const stores = ["google-play", "app-store", "mac-app-store", "galaxy-store", "app-gallery"];
		expect([...store].sort()).toEqual(stores.flatMap((s) => [`${s}.svg`, `${s}-outline.svg`]).sort());
		for (const f of store) {
			const svg = read("store", f);
			expect(svg, f).toMatch(
				/^<svg xmlns="http:\/\/www.w3.org\/2000\/svg" width="\d+" height="40" viewBox="0 0 \d+ 40"/,
			);
			expect(svg, f).not.toMatch(/foreignObject|data-figma/);
		}
	});

	it("el contorno es de un solo color y toma el del texto; los ids llevan el prefijo de su insignia", () => {
		for (const f of store.filter((f) => f.endsWith("-outline.svg")))
			expect(read("store", f).match(/#[0-9A-Fa-f]{6}/g), f).toBeNull();
		for (const f of store) {
			const svg = read("store", f);
			const ids = [...svg.matchAll(/ id="([^"]+)"/g)].map((m) => m[1] as string);
			for (const id of ids) expect(id, f).toMatch(new RegExp(`^store-${f.slice(0, -4)}-`));
			for (const m of svg.matchAll(/url\(#([^)]+)\)/g)) expect(ids, f).toContain(m[1]);
		}
	});
});

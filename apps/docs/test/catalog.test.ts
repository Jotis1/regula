import { readdirSync, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
	COMPONENT_GROUPS,
	catalogComponents,
	groupOf,
	neighborsOf,
	SECTIONS,
	sectionOf,
	slugOf,
} from "../src/lib/catalog";

const dir = fileURLToPath(new URL("../src/content/components/", import.meta.url));

/** The cards of the collection: slug (file name) and `name` from the frontmatter. */
const collection = readdirSync(dir)
	.filter((f) => f.endsWith(".md"))
	.map((f) => {
		const name = readFileSync(`${dir}${f}`, "utf8").match(/^name:\s*"?([^"\n]+)"?\s*$/m)?.[1];
		return { slug: f.replace(/\.md$/, ""), name };
	});

describe("catálogo de componentes", () => {
	// The count is not fixed: the catalogue grows with each component (test/catalog-sync.test.ts checks it against the
	// package)
	it("la colección tiene una ficha por componente del catálogo, cada una con `name`", () => {
		expect(collection).toHaveLength(catalogComponents().length);
		expect(collection.filter((c) => !c.name)).toEqual([]);
	});

	it("cada componente de la colección está en un solo grupo", () => {
		const placed = catalogComponents().map(slugOf);
		for (const { slug } of collection) {
			expect(
				placed.filter((s) => s === slug),
				`${slug} debería estar en un solo grupo`,
			).toHaveLength(1);
		}
		expect(placed).toHaveLength(collection.length);
	});

	it("ningún grupo nombra un componente que no existe", () => {
		const slugs = new Set(collection.map((c) => c.slug));
		const unknown = catalogComponents().filter((n) => !slugs.has(slugOf(n)));
		expect(unknown).toEqual([]);
	});

	it("el nombre del catálogo es el `name` de la ficha, con su mayúscula", () => {
		const nameBySlug = new Map(collection.map((c) => [c.slug, c.name]));
		for (const n of catalogComponents()) expect(nameBySlug.get(slugOf(n)), n).toBe(n);
	});

	it("no hay grupos vacíos ni ids repetidos", () => {
		expect(COMPONENT_GROUPS.filter((g) => g.components.length === 0)).toEqual([]);
		const ids = COMPONENT_GROUPS.map((g) => g.id);
		expect(new Set(ids).size).toBe(ids.length);
	});

	it("hay 12 grupos de aplicación y uno de Stream, el último, y entre todos reparten el catálogo", () => {
		const count = (stream: boolean) =>
			COMPONENT_GROUPS.filter((g) => !!g.stream === stream).flatMap((g) => g.components).length;
		expect(COMPONENT_GROUPS.filter((g) => !g.stream)).toHaveLength(12);
		expect(COMPONENT_GROUPS.filter((g) => g.stream)).toEqual([COMPONENT_GROUPS.at(-1)]);
		expect(count(false) + count(true)).toBe(catalogComponents().length);
		expect(count(true)).toBeGreaterThan(0);
	});

	it("cada grupo tiene su frase: una sola, corta, con punto final y distinta de las demás", () => {
		for (const g of COMPONENT_GROUPS) {
			expect(g.description, g.id).toMatch(/^[A-ZÁÉÍÓÚÑ][^.]{8,58}\.$/);
		}
		const phrases = COMPONENT_GROUPS.map((g) => g.description);
		expect(new Set(phrases).size).toBe(COMPONENT_GROUPS.length);
	});

	it("groupOf acepta el nombre o el slug", () => {
		expect(groupOf("Button")?.label).toBe("Acciones");
		expect(groupOf("button-group")?.label).toBe("Acciones");
		expect(groupOf("ChannelBanner")?.id).toBe("stream");
		expect(groupOf("Inexistente")).toBeUndefined();
	});

	it("each variant goes right after its main component, and the filters go together", () => {
		const list = catalogComponents();
		for (const run of [
			"Input Textarea Select MultiSelect",
			"Tooltip HelpIcon CopyTooltip",
			"FilterBar FilterMenu FilterPanel",
			"Accordion Disclosure",
		])
			expect(list.join(" ")).toContain(run);
		expect(groupOf("FilterBar")?.id).toBe("datos");
		expect(groupOf("Accordion")?.id).toBe("estructura-de-pagina");
		expect(groupOf("AppIcon")?.id).toBe("etiquetas-e-identidad");
		expect(groupOf("ProgressSteps")?.id).toBe("navegacion");
	});
});

describe("catálogo de secciones", () => {
	it("la cabecera tiene las cuatro secciones, en orden, y ningún tipo de componente tiene la suya", () => {
		expect(SECTIONS.map((s) => [s.id, s.label])).toEqual([
			["start", "Empezar"],
			["components", "Componentes"],
			["icons", "Iconos"],
			["standards", "Normas"],
		]);
		expect(SECTIONS.every((s) => s.href.startsWith("/") && s.href.endsWith("/"))).toBe(true);
	});

	it("sectionOf marca la sección de cada ruta", () => {
		expect(sectionOf("/")).toBeUndefined();
		expect(sectionOf("/start/install/")).toBe("start");
		expect(sectionOf("/recipes/pricing/")).toBe("start");
		expect(sectionOf("/standards/color/")).toBe("standards");
		expect(sectionOf("/components/")).toBe("components");
		expect(sectionOf("/components/button/")).toBe("components");
		expect(sectionOf("/components/stream-scene/")).toBe("components");
		expect(sectionOf("/components/stream-scene/full/")).toBe("components");
		expect(sectionOf("/components/channel-banner")).toBe("components");
		expect(sectionOf("/icons/")).toBe("icons");
		expect(sectionOf("/changelog/")).toBe("start");
		expect(sectionOf("/changelog/0.x/")).toBe("start");
	});

	it("slugOf reproduce el de la navegación del diseño", () => {
		expect(slugOf("ButtonGroup")).toBe("button-group");
		expect(slugOf("InlineCTA")).toBe("inline-cta");
		expect(slugOf("button-group")).toBe("button-group");
	});

	it("anterior y siguiente no salen de la sección y los relacionados son los de su grupo", () => {
		expect(neighborsOf("Button")).toEqual({
			prev: undefined,
			next: "ButtonUtility",
			related: [
				"ButtonUtility",
				"CloseButton",
				"ButtonGroup",
				"ToggleButton",
				"CopyValue",
				"SocialButton",
				"SocialButtonGroup",
				"AppStoreBadge",
			],
		});
		expect(neighborsOf("AppStoreBadge").next).toBe("Input");
		// The last one of Components does not jump to Stream, nor does the first one of Stream go back to Components
		expect(neighborsOf("ScaledPreview").next).toBe("Footer");
		expect(neighborsOf("JobPostCard").next).toBeUndefined();
		expect(neighborsOf("StreamAlert")).toMatchObject({ prev: undefined, next: "StreamEvents" });
		expect(neighborsOf("StreamAlert").related).toHaveLength(15);
		expect(neighborsOf("ChannelBanner").next).toBeUndefined();
		expect(neighborsOf("Ejemplo")).toEqual({ related: [] });
	});
});

import source from "@jotis-me/tokens/tokens.json";
import { describe, expect, it } from "vitest";
import {
	iconEntries,
	plain,
	type SearchEntry,
	searchGroups,
	tokenEntries,
} from "../src/features/search/entries";
import { fold } from "../src/lib/fold";
import { galleryEntries } from "../src/lib/gallery-entries";
import { shell } from "../src/lib/i18n/es/shell";
import { GALLERIES, iconsJson } from "../src/lib/icons-json";
import { type TokensSource, tokensJson } from "../src/lib/tokens-json";

const entries: SearchEntry[] = [
	{ group: "pages", label: "Tipografía", href: "/standards/typography/" },
	{ group: "pages", label: "Color", href: "/standards/color/" },
	{
		group: "components",
		label: "CommandMenu",
		description: "Menú de comandos (⌘K)",
		href: "/components/command-menu/",
	},
	{
		group: "components",
		label: "Modal",
		description: "Ventana sobre la página",
		href: "/components/modal/",
	},
	{
		group: "components",
		label: "Slideout",
		description: "Panel lateral, como un modal",
		href: "/components/slideout/",
	},
	{
		group: "tokens",
		label: "bg-overlay",
		description: "Color - Fondo de modal",
		href: "/standards/color/",
	},
	{ group: "icons", label: "Calendar", href: "/icons/?icon=Calendar" },
];

describe("búsqueda de la web", () => {
	it("sin texto, solo las páginas", () => {
		expect(searchGroups(entries, "  ").map((g) => g.group)).toEqual(["pages"]);
	});

	it('"modal": el componente Modal primero, luego coincidencias en la descripción y los tokens', () => {
		const groups = searchGroups(entries, "modal");
		expect(groups.map((g) => g.group)).toEqual(["components", "tokens"]);
		expect(groups[0]?.entries.map((e) => e.label)).toEqual(["Modal", "Slideout"]);
	});

	it("sin tildes ni mayúsculas", () => {
		expect(fold("Tipografía")).toBe("tipografia");
		expect(searchGroups(entries, "TIPOGRAFIA")[0]?.entries[0]?.label).toBe("Tipografía");
		expect(searchGroups(entries, "cal")[0]?.entries[0]?.href).toBe("/icons/?icon=Calendar");
	});

	it("varias palabras coinciden en cualquier orden, entre la etiqueta y las palabras clave", () => {
		const input: SearchEntry = {
			group: "components",
			label: "Input",
			href: "/components/input/",
			keywords: "campo texto formulario",
		};
		for (const q of ["texto campo", "input texto"])
			expect(searchGroups([...entries, input], q)[0]?.entries[0]?.label, q).toBe("Input");
		expect(searchGroups([...entries, input], "texto zzzz")).toEqual([]);
	});

	it("el índice trae los tokens de /tokens.json y los iconos de /icons.json, todas las galerías", () => {
		const { tokens } = tokensJson(source as unknown as TokensSource, "");
		const tokenIndex = tokenEntries(tokens, shell.index.tokens, (t) =>
			t.name === "bg-overlay" ? "bg-overlay" : undefined,
		);
		expect(tokenIndex).toHaveLength(tokens.length);
		expect(tokenIndex.find((e) => e.label === "width-xl")).toMatchObject({
			group: "tokens",
			href: "/standards/layout/",
		});
		expect(tokenIndex.find((e) => e.label === "backdrop-blur-sm")?.href).toBe("/standards/states/");
		expect(tokenIndex.find((e) => e.label === "display-2xl-semibold")?.description).toMatch(
			/^Tipografía - \d+px\/\d+px/,
		);

		const galleries = Object.fromEntries(GALLERIES.map((kind) => [kind, galleryEntries(kind)]));
		const icons = iconsJson(galleries as Parameters<typeof iconsJson>[0], "", "https://regula.jotis.me/");
		const iconIndex = iconEntries(icons.entries, shell.index.icons);
		expect(iconIndex).toHaveLength(icons.entries.length);
		expect(iconIndex.find((e) => e.label === "España")).toMatchObject({
			description: "Bandera",
			href: "/icons/flags/?icon=es",
		});
		expect(iconIndex.find((e) => e.label === "Calendar")?.href).toBe("/icons/?icon=Calendar");
		for (const kind of GALLERIES)
			expect(
				iconIndex.some((e) => e.href.startsWith(kind === "icons" ? "/icons/?" : `/icons/${kind}/?`)),
				kind,
			).toBe(true);
	});

	it("el texto completo va al final y sin repetir lo ya visible", () => {
		const text: SearchEntry[] = [
			{ group: "text", label: "Modal", href: "/components/modal/" },
			{
				group: "text",
				label: "Contenido y tono",
				description: "…un modal…",
				href: "/standards/content/",
			},
		];
		const groups = searchGroups(entries, "modal", text);
		expect(groups.at(-1)?.group).toBe("text");
		expect(groups.at(-1)?.entries.map((e) => e.href)).toEqual(["/standards/content/"]);
	});

	it("una norma se encuentra por su ID y por lo que dice", () => {
		const standards: SearchEntry[] = [
			{
				group: "standards",
				label: "NAM-001 - Los paquetes privados se llaman como su dominio, al revés",
				description: "Normas - Nombres",
				href: "/standards/naming/#nam-001",
				keywords: "notación de dominio inverso de Java",
			},
		];
		for (const q of ["NAM-001", "dominio inverso"]) {
			const groups = searchGroups([...entries, ...standards], q);
			expect(groups.find((g) => g.group === "standards")?.entries[0]?.href, q).toBe(
				"/standards/naming/#nam-001",
			);
		}
	});

	it("extracto de Pagefind en texto plano", () => {
		expect(plain("Una <mark>modal</mark> &amp; su  foco")).toBe("Una modal & su foco");
	});
});

// The structure of the site is built with components of the package (docs-site, «Estructura con componentes del
// paquete»; design D5 of docs-site-with-own-components): each piece imports its component and does not paint its page
// tag by hand (`<header>`, `<footer>`).
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { describe, expect, it } from "vitest";

const src = (file: string) => readFileSync(join(import.meta.dirname, "../src", file), "utf8");
const importsFromPackage = (code: string, name: string) =>
	[...code.matchAll(/import\s*\{([^}]*)\}\s*from\s*"@jotis-me\/react"/g)].some((m) =>
		(m[1] ?? "").split(",").some((n) => n.trim() === name),
	);

const PIECES: { file: string; uses: string }[] = [
	{ file: "components/SiteHeader.astro", uses: "HeaderNav" },
	{ file: "components/SiteFooter.astro", uses: "Footer" },
	{ file: "components/SiteHeaderMobile.tsx", uses: "HeaderNav" },
	{ file: "components/ThemeMenu.tsx", uses: "Dropdown" },
	{ file: "features/search/SiteSearch.tsx", uses: "CommandMenu" },
	{ file: "pages/[...lang]/index.astro", uses: "LinkCard" },
];

/**
 * No exceptions since `redesign-docs-site-v2`: the side navigation is `SidebarNav` with `disclosure="native"`, HTML
 * from the server that works without JavaScript.
 */
const EXEMPT: string[] = [];

/**
 * Interactive pieces painted by hand (lowercase tags: `<a>`, `<button>`, `<nav>`, `<header>`, `<footer>`) that are
 * accepted, with their reason. Any other makes the test fail: use the component of the package or extend it.
 * If one disappears, remove it from here so that the list stays true.
 */
const HAND_MADE: Record<string, { tag: string; why: string }[]> = {
	"components/SiteHeader.astro": [{ tag: "a", why: "la marca, que entra en el slot `brand` de HeaderNav" }],
	"components/SiteFooter.astro": [],
	"components/SiteHeaderMobile.tsx": [{ tag: "a", why: "la marca, que entra en `brand` de HeaderNav" }],
	"components/ThemeMenu.tsx": [],
	"features/search/SiteSearch.tsx": [
		{ tag: "button", why: "disparador de la búsqueda con aspecto de campo (NOTAS 3.4)" },
	],
	// Since `redesign-docs-site-v2` the search of the home page is a read-only `Input` and the map, `LinkCard`
	"pages/[...lang]/index.astro": [],
};

/**
 * The same for the pieces of the content, in all of `src`: tables (`Table`), code (`CodeSnippet`), buttons, fields and
 * dialogs. A new page enters the check by itself.
 */
const CONTENT_TAGS = /<(table|pre|button|input|select|textarea|dialog)(?=[\s>/])/g;
const files = readdirSync(join(import.meta.dirname, "../src"), { recursive: true, encoding: "utf8" })
	.map((file) => file.replaceAll("\\", "/"))
	.filter((file) => /\.(astro|tsx|mdx|md)$/.test(file));
// Code blocks, inline code and comments are left out: a tag there is text
const painted = (code: string) =>
	code.replace(/```[\s\S]*?```|\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->|^\s*\/\/.*$|`[^`\n]*`/gm, "");

const handTags = (code: string) =>
	[...code.matchAll(/<(a|button|nav|header|footer)(?=[\s>/])/g)].map((m) => m[1]).sort();

describe("estructura de la web con componentes del paquete", () => {
	for (const { file, uses } of PIECES)
		it(`${file} usa ${uses} de @jotis-me/react`, () => {
			expect(importsFromPackage(src(file), uses)).toBe(true);
		});

	it("la cabecera y el pie no pintan a mano <header> ni <footer>", () => {
		expect(src("components/SiteHeader.astro")).not.toMatch(/<header[\s>]/);
		expect(src("components/SiteFooter.astro")).not.toMatch(/<footer[\s>]/);
	});

	for (const [file, allowed] of Object.entries(HAND_MADE))
		it(`${file} no pinta navegación ni enlaces a mano fuera de los aceptados`, () => {
			expect(handTags(src(file))).toEqual(allowed.map((h) => h.tag).sort());
		});

	it("ninguna página pinta a mano una tabla, un bloque de código, un botón ni un campo", () => {
		const found = files.flatMap((file) =>
			[...painted(src(file)).matchAll(CONTENT_TAGS)].map((m) => `${file}: <${m[1]}>`),
		);
		const allowed = Object.entries(HAND_MADE).flatMap(([file, list]) =>
			list.filter((h) => h.tag === "button").map((h) => `${file}: <${h.tag}>`),
		);
		expect(found.sort()).toEqual(allowed.sort());
	});

	it("el Markdown pinta sus bloques de código y sus tablas con el paquete en todas las páginas MDX", () => {
		const map = src("components/mdx.ts");
		expect(map).toMatch(/pre: MdxPre/);
		expect(map).toMatch(/table: MdxTable/);
		expect(src("pages/[...lang]/standards/[area].astro")).toContain("components={mdxIn(lang)}");
		for (const file of ["start", "recipes"])
			expect(src(`pages/[...lang]/${file}/[slug].astro`)).toContain("components={mdxIn(lang)}");
	});

	it("la navegación lateral es SidebarNav con submenús nativos, sin isla", () => {
		expect(EXEMPT).toEqual([]);
		const nav = src("components/SideNav.astro");
		expect(nav).toContain("SidebarNav");
		expect(nav).toContain('disclosure="native"');
		expect(nav).not.toMatch(/<SidebarNav[^>]*client:/);
	});
});

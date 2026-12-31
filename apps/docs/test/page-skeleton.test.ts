// Common skeleton of the pages (design D1 of redesign-docs-site-v2): a single `h1` (the one of `PageHeader`), the
// sections in `h2`, the «En esta página» index as `Tabs` of anchor links and without the mobile dropdown.
import { loadRenderers } from "astro:container";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { getContainerRenderer } from "@astrojs/react";
import { experimental_AstroContainer as AstroContainer } from "astro/container";
import { beforeAll, describe, expect, it } from "vitest";
import ComponentPage from "../src/layouts/ComponentPage.astro";
import StandardsPage from "../src/layouts/StandardsPage.astro";
import { splitCard } from "../src/lib/card";
import { propsOf } from "../src/lib/props";

const fixture = fileURLToPath(new URL("./fixtures/Ejemplo.tsx", import.meta.url));
const card = splitCard(
	[
		"**Cuándo usarlo.** Úsalo para probar.",
		"**Evita.** Usarlo en producción.",
		"**Foco.** Anillo de 4 px.",
	].join("\n\n"),
);

const count = (html: string, re: RegExp) => html.match(re)?.length ?? 0;
const h1s = (html: string) => count(html, /<h1[\s>]/g);
const h2s = (html: string) =>
	[...html.matchAll(/<h2[^>]*>([\s\S]*?)<\/h2>/g)].map((m) => m[1]?.replace(/<[^>]+>/g, "").trim());

let component = "";
let standards = "";

beforeAll(async () => {
	const renderers = await loadRenderers([getContainerRenderer()]);
	const container = await AstroContainer.create({ renderers });
	component = await container.renderToString(ComponentPage, {
		props: {
			name: "Button",
			description: "La acción de la pantalla.",
			card,
			props: propsOf(fixture, "Ejemplo"),
			next: "<Button />",
			astro: "<Button />",
		},
		request: new Request("https://regula.jotis.me/components/button/"),
	});
	standards = await container.renderToString(StandardsPage, {
		props: {
			slug: "color",
			title: "Color",
			description: "Los tokens son semánticos.",
			headings: [
				{ slug: "lo-esencial", text: "Lo esencial" },
				{ slug: "contraste", text: "Contraste" },
			],
			source: "apps/docs/src/content/standards/color.yaml",
		},
		slots: { default: "<p>Texto.</p>" },
		request: new Request("https://regula.jotis.me/standards/color/"),
	});
});

describe("esqueleto común de página", () => {
	it("la de componente tiene un solo h1, con el nombre, y sus secciones en h2", () => {
		expect(h1s(component)).toBe(1);
		expect(component).toMatch(/<h1[^>]*>Button<\/h1>/);
		const titles = h2s(component);
		for (const t of ["Cuándo usarlo", "Props", "Código"]) expect(titles).toContain(t);
		expect(component).not.toMatch(/<h[3-6][^>]*>(Props|Código)</);
	});

	it("la de un área de normas tiene un solo h1, con el título", () => {
		expect(h1s(standards)).toBe(1);
		expect(standards).toMatch(/<h1[^>]*>Color<\/h1>/);
	});

	it("la importación va en un campo de solo lectura con su botón de copiar", () => {
		expect(component).toMatch(
			/<input[^>]*readonly[^>]*value="import \{ Button \} from &quot;@jotis-me\/react&quot;"/i,
		);
		expect(component).toContain('data-copy="import { Button } from &quot;@jotis-me/react&quot;"');
		expect(component).toMatch(/<button[^>]*>[\s\S]*?Copiar/);
	});

	it("el índice «En esta página» es una nav de enlaces de ancla con el primero marcado, sin el desplegable de móvil", () => {
		for (const html of [component, standards]) {
			expect(html).not.toMatch(/<summary[^>]*>\s*En esta página/);
			const nav = html.slice(html.indexOf('<nav aria-label="En esta página"'));
			expect(nav).not.toBe("");
			expect(nav).not.toContain('role="tablist"');
			expect(count(nav.slice(0, nav.indexOf("</nav>")), /aria-current="location"/g)).toBe(1);
		}
		expect(component).toContain('href="#props"');
		expect(standards).toContain('href="#lo-esencial"');
		// It is only painted on desktop
		expect(component).toMatch(/data-toc[^>]*class="[^"]*\bhidden\b[^"]*\bxl:flex\b/);
	});
});

describe("páginas con su propia cabecera", () => {
	const page = (file: string) => readFileSync(join(import.meta.dirname, "../src", file), "utf8");
	const WITH_HEADER = [
		"pages/[...lang]/changelog/[...major].astro",
		"pages/[...lang]/components/index.astro",
		"components/IconsHeader.astro",
		"layouts/ComponentPage.astro",
		"layouts/ProseMdx.astro",
		"layouts/StandardsPage.astro",
	];
	for (const file of WITH_HEADER)
		it(`${file} usa PageHeader y no pinta su propio h1`, () => {
			expect(page(file)).toMatch(/import \{[^}]*\bPageHeader\b[^}]*\} from "@jotis-me\/react"/);
			expect(page(file)).not.toMatch(/<h1[\s>]/);
		});

	for (const name of ["index", "logos", "flags", "payments", "files", "cursors"])
		it(`/icons/ ${name} usa la cabecera de los iconos y no pinta su propio h1`, () => {
			const file = page(`pages/[...lang]/icons/${name}.astro`);
			expect(file).toContain("<IconsHeader");
			expect(file).not.toMatch(/<h1[\s>]/);
		});

	for (const file of ["pages/[...lang]/index.astro", "components/NotFound.astro"])
		it(`${file} lleva su propio titular, no un PageHeader`, () => {
			expect(page(file)).not.toContain("PageHeader");
			expect(page(file)).toMatch(/<h1[\s>]/);
		});
});

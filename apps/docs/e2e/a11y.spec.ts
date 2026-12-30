import { readdirSync, readFileSync, statSync } from "node:fs";
import { join, relative, sep } from "node:path";
import AxeBuilder from "@axe-core/playwright";
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

// Todas las páginas construidas de la web (sin las de comparación visual ni las de captura de las cards, que no son navegables)
const dist = join(import.meta.dirname, "../dist");
function pages(dir: string): string[] {
	return readdirSync(dir).flatMap((f) => {
		const p = join(dir, f);
		if (statSync(p).isDirectory())
			return f === "visual" || f === "showcase" || f === "_astro" ? [] : pages(p);
		// Redirect stubs (the old Spanish routes) are not pages: the browser leaves them while axe runs
		if (f === "index.html" && readFileSync(p, "utf8").includes('http-equiv="refresh"')) return [];
		return f === "index.html" ? [`/${relative(dist, dir).split(sep).join("/")}/`.replace("//", "/")] : [];
	});
}

// Excepciones de contraste que documenta la guía (GUIA.md, «Contraste»): `text-success-primary` (3,2:1) y
// `text-warning-primary` (2,9:1) sobre blanco valen junto a un icono. Solo se perdonan si el texto lleva su icono.
const ICON_EXCEPTIONS = [".text-success-primary", ".text-warning-primary"];
// The home paints a button in the color that the visitor picks, to show when its text cannot be read and which color
// Regula uses instead. Only that sample, hidden from screen readers, may fail.
const CONTRAST_SAMPLE = "[data-contrast-sample][aria-hidden=true]";
async function documentedContrastException(page: Page, rule: string, target: string): Promise<boolean> {
	if (rule !== "color-contrast") return false;
	return page
		.locator(target)
		.evaluate(
			(el, [sample, ...classes]) =>
				el.matches(sample as string) ||
				(classes.some((c) => el.matches(c)) && !!el.querySelector("svg")),
			[CONTRAST_SAMPLE, ...ICON_EXCEPTIONS],
		);
}

// SEC-012: el navegador avisa con `securitypolicyviolation` de todo lo que la CSP bloquea. Se apunta desde antes de
// cargar la página, para ver también lo que bloquea al pintarla.
type CspWindow = { __cspViolations?: string[] };
test.beforeEach(async ({ page }) => {
	await page.addInitScript(() => {
		const w = window as unknown as CspWindow;
		w.__cspViolations = [];
		document.addEventListener("securitypolicyviolation", (e) =>
			w.__cspViolations?.push(`${e.effectiveDirective} ${e.blockedURI || "(inline)"}`),
		);
	});
});
const cspViolations = (page: Page) =>
	page.evaluate(() => (window as unknown as CspWindow).__cspViolations ?? []);

/** Las islas a la vista se hidratan nada más cargar: si axe pasa a la vez, ve el DOM a medio cambiar (ids de React
 * Aria y etiquetas que aún no están). Las de fuera de la vista siguen con su HTML de servidor. */
const islandsReady = (page: Page) =>
	page.waitForFunction(() =>
		// `astro-island` es `display: contents` (su caja mide 0): se mira la de sus hijos
		[...document.querySelectorAll("astro-island[ssr]")].every((island) =>
			[...island.children].every((child) => {
				const r = child.getBoundingClientRect();
				return r.height === 0 || r.top > innerHeight || r.bottom < 0;
			}),
		),
	);

for (const path of pages(dist)) {
	for (const dark of [false, true]) {
		test(`${path} sin fallos de accesibilidad serios (${dark ? "oscuro" : "claro"})`, async ({
			page,
		}) => {
			await page.emulateMedia({ colorScheme: dark ? "dark" : "light" });
			await page.goto(path);
			await expect(page.locator("html")).toHaveClass(dark ? /dark-mode/ : /^(?!.*dark-mode)/);
			await islandsReady(page);
			const result = await new AxeBuilder({ page }).analyze();
			for (const v of result.violations) {
				const keep = [];
				for (const n of v.nodes)
					if (!(await documentedContrastException(page, v.id, n.target.join(" ")))) keep.push(n);
				v.nodes = keep;
			}
			const serious = result.violations
				.filter((v) => v.nodes.length && (v.impact === "serious" || v.impact === "critical"))
				.map(
					(v) =>
						`${v.id}: ${v.nodes
							.slice(0, 3)
							.map((n) => n.target.join(" "))
							.join(", ")}`,
				);
			expect(serious).toEqual([]);
			// SEC-012: la CSP de Astro va en una <meta> de cada página, y no bloquea nada de lo que la página usa
			await expect(page.locator('meta[http-equiv="content-security-policy" i]')).toHaveCount(1);
			expect(await cspViolations(page)).toEqual([]);
			if (dark) return;
			// A 390px aparecen cajas que se desplazan en horizontal (tablas, ejemplos anchos) que en escritorio caben: cada
			// una tiene que poder enfocarse para desplazarla con el teclado. Solo esta regla, que es la que depende del
			// ancho, y sin volver a cargar la página.
			await page.setViewportSize({ width: 390, height: 844 });
			await islandsReady(page);
			const narrow = await new AxeBuilder({ page })
				.withRules(["scrollable-region-focusable"])
				.analyze();
			expect(
				narrow.violations.flatMap((v) => v.nodes.map((n) => n.target.join(" "))),
				"a 390px, lo que se desplaza se puede enfocar",
			).toEqual([]);
		});
	}
}

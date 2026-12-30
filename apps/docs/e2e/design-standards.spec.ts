// Design standards (spec docs-site, «Normas de diseño»): each rule has its drawings, made with real components, and
// each area ends with its reference. What the MCP and `/standards.json` link to exists on the page.
import { expect, test } from "./fixtures";

const AREAS = [
	"composition",
	"content",
	"color",
	"typography",
	"layout",
	"states",
	"iconography",
	"backgrounds",
	"brand",
	"print",
	"components",
];

for (const area of AREAS)
	test(`/standards/${area}/: cada norma enseña lo que sí y lo que no, dibujado e inerte`, async ({
		page,
	}) => {
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(`/standards/${area}/`);
		const examples = page.locator("[data-examples]");
		expect(await examples.count()).toBeGreaterThan(0);
		for (const pair of await examples.all()) {
			for (const verdict of ["Esto sí", "Esto no"])
				await expect(pair.locator("figcaption", { hasText: verdict }).first()).toBeVisible();
			for (const figure of await pair.locator("figure:not(:has(astro-island))").all())
				await expect(figure.locator("[inert]")).toHaveCount(1);
		}
		expect(
			await page.evaluate(() => document.documentElement.scrollWidth - innerWidth),
		).toBeLessThanOrEqual(0);
	});

test("el caso malo y el bueno son el mismo componente, con el texto de la guía", async ({ page }) => {
	await page.goto("/standards/content/");
	for (const text of ["Error 422", "Ese correo no parece un correo. Revísalo."])
		await expect(
			page.locator("[inert]").filter({ hasText: text }).locator("input").first(),
		).toBeVisible();
});

test("cada sección de la referencia que da /standards.json existe en su página", async ({
	page,
	request,
}) => {
	const { areas } = await (await request.get("/standards.json")).json();
	const urls: string[] = areas.flatMap(
		(a: { reference?: { url: string }[] }) => a.reference?.map((s) => s.url) ?? [],
	);
	expect(urls.length).toBeGreaterThan(10);
	for (const url of urls) {
		const { pathname, hash } = new URL(url);
		if (new URL(page.url(), "http://x").pathname !== pathname) await page.goto(pathname);
		await expect(page.locator(`[id="${decodeURIComponent(hash.slice(1))}"]`), url).toHaveCount(1);
	}
});

test("Marca tiene a Regula en fuchsia y la variante Claro", async ({ page }) => {
	await page.goto("/standards/brand/");
	await expect(page.getByRole("row", { name: /^Regula Re/ })).toContainText("fuchsia");
	await expect(page.getByRole("row", { name: /^Claro/ })).toContainText("Dentro de la interfaz clara");
});

test("el índice de Documentos y PDF lleva a las normas y a la referencia", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/standards/print/");
	const toc = page.getByRole("navigation", { name: "En esta página" });
	for (const name of [
		"A4 en vertical, con márgenes de 20 mm",
		"Tamaños en puntos",
		"Con @react-pdf/renderer",
		"Desde el navegador",
	])
		await expect(toc.getByRole("link", { name })).toBeVisible();
});

for (const old of ["/foundations/color/", "/foundations.json", "/foundations/stream/"])
	test(`la URL antigua ${old} ya no existe`, async ({ request }) => {
		expect((await request.get(old)).status()).toBe(404);
	});

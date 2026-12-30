// /changelog/ pinta las listas de una entrada como listas (design D11): la 0.4.0 trae dos, de cuatro y de tres elementos.
import { expect, test } from "./fixtures";

test("la entrada de la 0.4.0 pinta sus dos listas como <ul>/<li> y no deja guiones sueltos", async ({
	page,
}) => {
	await page.goto("/changelog/#v0.4.0");
	const version = page.locator('[data-version="0.4.0"]');
	const novedades = version.locator("section", { has: page.getByRole("heading", { name: "Novedades" }) });
	const lists = novedades.locator("ul ul");
	await expect(lists).toHaveCount(2);
	await expect(lists.nth(0).locator("li")).toHaveCount(4);
	await expect(lists.nth(1).locator("li")).toHaveCount(3);
	// Ningún párrafo del historial empieza por un guion: las listas ya no salen como texto corrido
	const loose = await version
		.locator("p")
		.evaluateAll((ps) => ps.filter((p) => /(^|\s)- /.test(p.textContent ?? "")).length);
	expect(loose).toBe(0);
});

test("la 0.9.0 pinta su sublista, sin guiones ni asteriscos sueltos", async ({ page }) => {
	await page.goto("/changelog/");
	const version = page.locator('[data-version="0.9.0"]');
	// La lista de `ChatBox` va dentro de su elemento
	const chatbox = version.locator("li", { hasText: /^ChatBox:/ });
	await expect(chatbox.locator(":scope > ul > li")).toHaveCount(3);
	const text = (await version.textContent()) ?? "";
	expect(text).not.toMatch(/(^|\s)- /);
	expect(text).not.toContain("**");
});

test("la negrita del historial se pinta como negrita", async ({ page }) => {
	await page.goto("/changelog/");
	await expect(page.locator("main strong").first()).toBeVisible();
	expect((await page.locator("main").textContent()) ?? "").not.toContain("**");
});

test("las subidas de dependencias no salen como arreglos", async ({ page }) => {
	await page.goto("/changelog/");
	await expect(page.locator("main")).not.toContainText(/@jotis-me\/\w+@\d+\.\d+\.\d+/);
});

test("links each component to its page and each package to its version on npm", async ({ page }) => {
	await page.goto("/changelog/#v0.19.0");
	const version = page.locator('[data-version="0.19.0"]');
	await expect(version.getByRole("link", { name: "MultiSelect" })).toHaveAttribute(
		"href",
		"/components/multi-select/",
	);
	for (const pkg of ["react", "tokens", "assets"])
		await expect(version.locator("[data-packages]").getByRole("link", { name: pkg })).toHaveAttribute(
			"href",
			`https://www.npmjs.com/package/@jotis-me/${pkg}/v/0.19.0`,
		);
	// No link of the history goes to a component that has no page
	const hrefs = await page
		.locator('main a[href^="/components/"]')
		.evaluateAll((all) => [...new Set(all.map((a) => a.getAttribute("href") ?? ""))]);
	expect(hrefs.length).toBeGreaterThan(20);
	for (const href of hrefs) expect((await page.request.get(href)).status(), href).toBe(200);
});

test("a version number is larger than the titles of its sections", async ({ page }) => {
	await page.goto("/changelog/#v0.21.0");
	const version = page.locator('[data-version="0.21.0"]');
	const size = (level: number) =>
		version
			.getByRole("heading", { level })
			.first()
			.evaluate((h) => Number.parseFloat(getComputedStyle(h).fontSize));
	expect(await size(2)).toBeGreaterThan((await size(3)) * 1.4);
});

test("/changes.json trae las mismas versiones que la página", async ({ page, request }) => {
	const json = (await (await request.get("/changes.json")).json()) as { versions: { version: string }[] };
	await page.goto("/changelog/");
	const shown = await page
		.locator("[data-version]")
		.evaluateAll((all) => all.map((e) => e.getAttribute("data-version")));
	expect(json.versions.map((v) => v.version)).toEqual(shown);
});

test("la tabla de migración de la 0.8.0 se pinta como tabla, sin barras sueltas", async ({ page }) => {
	await page.goto("/changelog/");
	const version = page.locator('[data-version="0.8.0"]');
	const table = version.locator("table").first();
	await expect(table.locator("th")).toHaveText(["Antes (0.7)", "Ahora"]);
	expect(await table.locator("tbody tr").count()).toBeGreaterThan(5);
	expect((await version.textContent()) ?? "").not.toContain("| ---");
	// Si no cabe, se desplaza dentro de su caja y no la página
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("only the last three versions start open, and a link to another one opens it", async ({ page }) => {
	await page.goto("/changelog/");
	const open = page.locator("details[data-version][open]");
	await expect(open).toHaveCount(3);
	const old = page.locator('[data-version="0.17.0"]');
	await expect(old.locator("summary")).toContainText(/\d+ cambios?/);
	await page.goto("/changelog/#v0.17.0");
	await expect(old).toHaveAttribute("open", "");
	await expect(old.locator("h2")).toBeInViewport();
	// Closed again, the same link opens it: the address does not change, so no `hashchange` arrives
	await old.locator("summary").click();
	await expect(old).not.toHaveAttribute("open", "");
	await page.setViewportSize({ width: 1440, height: 900 });
	await page
		.getByRole("navigation", { name: "En esta página" })
		.getByRole("link", { name: "0.17.0" })
		.click();
	await expect(old).toHaveAttribute("open", "");
});

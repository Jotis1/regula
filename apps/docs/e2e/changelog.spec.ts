// /changelog/ renders the lists of an entry as lists (design D11): 0.4.0 brings two, with four and three items.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

/** The page of each major version (`{ "0.x": "/changelog/" }`), the newest first: they change when a major comes out. */
async function majorPages(page: Page): Promise<Record<string, string>> {
	await page.goto("/changelog/");
	return JSON.parse((await page.locator("[data-majors]").getAttribute("data-majors")) ?? "{}");
}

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
	// No paragraph of the changelog starts with a hyphen: the lists no longer come out as running text
	const loose = await version
		.locator("p")
		.evaluateAll((ps) => ps.filter((p) => /(^|\s)- /.test(p.textContent ?? "")).length);
	expect(loose).toBe(0);
});

test("la 0.9.0 pinta su sublista, sin guiones ni asteriscos sueltos", async ({ page }) => {
	await page.goto("/changelog/#v0.9.0");
	const version = page.locator('[data-version="0.9.0"]');
	// The list of `ChatBox` goes inside its item
	const chatbox = version.locator("li", { hasText: /^ChatBox:/ });
	await expect(chatbox.locator(":scope > ul > li")).toHaveCount(3);
	const text = (await version.textContent()) ?? "";
	expect(text).not.toMatch(/(^|\s)- /);
	expect(text).not.toContain("**");
});

test("la negrita del historial se pinta como negrita", async ({ page }) => {
	const pages = await majorPages(page);
	for (const path of Object.values(pages)) {
		await page.goto(path);
		// Not every version has something in bold: the ones of the 0.x do
		if (path === pages["0.x"]) await expect(page.locator("main strong").first()).toBeVisible();
		expect((await page.locator("main").textContent()) ?? "", path).not.toContain("**");
	}
});

test("las subidas de dependencias no salen como arreglos", async ({ page }) => {
	for (const path of Object.values(await majorPages(page))) {
		await page.goto(path);
		await expect(page.locator("main")).not.toContainText(/@jotis-me\/\w+@\d+\.\d+\.\d+/);
	}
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

test("/changes.json trae las mismas versiones que las páginas del historial", async ({ page, request }) => {
	const json = (await (await request.get("/changes.json")).json()) as { versions: { version: string }[] };
	const shown: (string | null)[] = [];
	for (const path of Object.values(await majorPages(page))) {
		await page.goto(path);
		shown.push(
			...(await page
				.locator("[data-version]")
				.evaluateAll((all) => all.map((e) => e.getAttribute("data-version")))),
		);
	}
	expect(json.versions.map((v) => v.version)).toEqual(shown);
});

test("la tabla de migración de la 0.8.0 se pinta como tabla, sin barras sueltas", async ({ page }) => {
	await page.goto("/changelog/#v0.8.0");
	const version = page.locator('[data-version="0.8.0"]');
	const table = version.locator("table").first();
	await expect(table.locator("th")).toHaveText(["Antes (0.7)", "Ahora"]);
	expect(await table.locator("tbody tr").count()).toBeGreaterThan(5);
	expect((await version.textContent()) ?? "").not.toContain("| ---");
	// If it does not fit, it scrolls inside its box and the page does not
	expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
});

test("only the last three versions start open, and a link to another one opens it", async ({ page }) => {
	await page.goto((await majorPages(page))["0.x"] ?? "");
	const open = page.locator("[data-version] > details[open]");
	await expect(open).toHaveCount(3);
	const old = page.locator('[data-version="0.17.0"] > details');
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

test("a version with a name shows its picture open, and only its name folded", async ({ page }) => {
	await page.goto("/changelog/#v1.0.0-beta.0");
	const version = page.locator('[data-version="1.0.0-beta.0"]');
	const summary = version.locator("summary");
	const picture = version.locator("[data-update]");
	await expect(summary).toBeInViewport({ ratio: 1 });
	await expect(picture).toBeInViewport({ ratio: 0.5 });
	await expect(summary.getByText("The Beta Update")).toBeHidden();
	// The keyboard goes from the version to its packages: the pieces of the drawing are not controls
	await summary.focus();
	await page.keyboard.press("Tab");
	await expect(version.locator("[data-packages] a").first()).toBeFocused();
	await summary.click();
	await expect(picture).toBeHidden();
	await expect(summary.getByText("The Beta Update")).toBeVisible();
});

for (const width of [320, 390])
	test(`the picture of a version fits at ${width} px`, async ({ page }) => {
		await page.setViewportSize({ width, height: 844 });
		await page.goto("/changelog/#v1.0.0-beta.0");
		const picture = page.locator('[data-update="1.0.0-beta.0"]');
		await expect(picture).toBeVisible();
		expect(await picture.evaluate((e) => e.scrollWidth - e.clientWidth)).toBe(0);
		expect(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(true);
	});

test.describe("the index of the page", () => {
	test.use({ viewport: { width: 1440, height: 700 } });

	test("scrolls and follows the reading without a bar of its own", async ({ page }) => {
		await page.goto((await majorPages(page))["0.x"] ?? "");
		const toc = page.locator("[data-toc]");
		expect(await toc.evaluate((e) => e.scrollHeight > e.clientHeight)).toBe(true);
		// The tests hide the bars, so what is checked is that this one asks for none
		await expect(toc).toHaveCSS("scrollbar-width", "none");
		await page.evaluate(() => scrollTo(0, document.documentElement.scrollHeight));
		await expect(toc.getByRole("link").last()).toBeInViewport();
	});
});

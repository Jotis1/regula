// The site in English and the change of language (spec docs-site). The redirect of the home lives in Vercel:
// test/chosen-lang.test.ts checks its conditions.
import AxeBuilder from "@axe-core/playwright";
import { expect, searchReady, test } from "./fixtures";

const notice = "[data-lang-notice]";

test("el enlace de la cabecera lleva a la misma página, con su sección, y recuerda el idioma", async ({
	page,
	context,
}) => {
	await page.goto("/standards/states/#sta-003");
	await page.getByRole("banner").getByRole("link", { name: "English" }).click();
	await expect(page).toHaveURL("/en/standards/states/#sta-003");
	await expect(page.locator("html")).toHaveAttribute("lang", "en");
	expect(await context.cookies()).toContainEqual(
		expect.objectContaining({ name: "regula-lang", value: "en" }),
	);
	await page.getByRole("banner").getByRole("link", { name: "Español", exact: true }).click();
	await expect(page).toHaveURL("/standards/states/#sta-003");
});

test("en el móvil el enlace va en el menú", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 844 });
	await page.goto("/en/components/button/");
	await page.getByRole("button", { name: "Open menu" }).click();
	await page.getByRole("link", { name: "Español", exact: true }).click();
	await expect(page).toHaveURL("/components/button/");
});

test("con el navegador en el idioma de la página no hay aviso", async ({ page }) => {
	await page.goto("/components/button/");
	await searchReady(page);
	await expect(page.locator(notice)).toHaveCount(0);
});

test.describe("con el navegador en inglés", () => {
	test.use({ locale: "en-GB" });

	test("una página en español lo dice en inglés y lleva a la suya", async ({ page }) => {
		await page.goto("/components/button/");
		await expect(page.locator(notice)).toHaveAttribute("lang", "en");
		const { violations } = await new AxeBuilder({ page }).include(notice).analyze();
		expect(violations).toEqual([]);
		await page.locator(notice).getByRole("link", { name: "Read it in English" }).click();
		await expect(page).toHaveURL("/en/components/button/");
		await page.goto("/components/");
		await searchReady(page);
		await expect(page.locator(notice)).toHaveCount(0);
	});

	test("cerrado, no vuelve a salir en otra página", async ({ page }) => {
		await page.goto("/components/button/");
		await page.locator(notice).getByRole("button", { name: "Stay in Spanish" }).click();
		await expect(page.locator(notice)).toHaveCount(0);
		await page.goto("/icons/");
		await searchReady(page);
		await expect(page.locator(notice)).toHaveCount(0);
	});
});

test("una dirección de /en/ que no existe ofrece la portada en inglés", async ({ page }) => {
	await page.goto("/en/does-not-exist/");
	await expect(page.locator("[data-not-found]").getByRole("link", { name: /home/i })).toHaveAttribute(
		"href",
		"/en/",
	);
});

test("la búsqueda en inglés da resultados en inglés", async ({ page }) => {
	await page.goto("/en/");
	await page
		.getByRole("banner")
		.getByRole("button", { name: /Search Regula/ })
		.click();
	await page.getByRole("dialog").getByRole("combobox").fill("dropdown menu");
	const first = page.getByRole("dialog").getByRole("option").first();
	await expect(first).toContainText("Dropdown");
	await first.click();
	await expect(page).toHaveURL(/\/en\/components\//);
});

for (const path of [
	"/en/",
	"/en/components/",
	"/en/components/button/",
	"/en/components/modal/compositions/",
	"/en/standards/color/",
	"/en/recipes/dashboard/",
	"/en/start/mcp/",
	"/en/icons/flags/",
	"/en/changelog/",
])
	test(`${path}: sin errores, sin desbordar en el móvil y accesible`, async ({ page }) => {
		const errors: string[] = [];
		page.on("pageerror", (error) => errors.push(error.message));
		page.on("console", (message) => message.type() === "error" && errors.push(message.text()));
		await page.setViewportSize({ width: 390, height: 844 });
		await page.goto(path);
		await expect(page.locator("h1")).toBeVisible();
		expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
		// The colours are the ones of the page in Spanish, which a11y.spec.ts looks at with their documented exceptions
		const { violations } = await new AxeBuilder({ page })
			.withTags(["wcag2a", "wcag2aa", "wcag21aa"])
			.disableRules("color-contrast")
			.analyze();
		expect(violations.filter((v) => v.impact === "serious" || v.impact === "critical")).toEqual([]);
		expect(errors).toEqual([]);
	});

// /start/install/: the text of the README, its table of contents, its place in the path and the CodeSnippet of the
// package.
import { expect, test } from "./fixtures";

test.use({ viewport: { width: 1440, height: 900 } });

test("la instalación va en Empezar, antes de las normas", async ({ page }) => {
	await page.goto("/start/install/");
	await expect(page.locator("main")).toContainText("y con él los iconos de línea de @untitledui/icons.");
	await expect(page.getByRole("navigation", { name: "Migas de pan" })).toContainText("Empezar");
	const pager = page.getByRole("navigation", { name: "Anterior y siguiente" });
	await expect(pager.getByRole("link", { name: /Anterior\s*Qué es Regula/ })).toHaveAttribute("href", "/");
	await expect(pager.getByRole("link", { name: /Siguiente\s*Normas/ })).toHaveAttribute(
		"href",
		"/standards/",
	);
	await expect(page.getByRole("link", { name: "Proponer un cambio" })).toHaveAttribute(
		"href",
		"https://github.com/Jotis1/regula/edit/main/apps/docs/src/content/start/install.mdx",
	);
});

test("tiene su índice «En esta página» y cada enlace lleva a su sección", async ({ page }) => {
	await page.goto("/start/install/");
	const links = page.getByRole("navigation", { name: "En esta página" }).getByRole("link");
	await expect(links).toHaveText([
		"Next.js (App Router)",
		"Astro",
		"Lo que pone tu app",
		"Cambiar los valores",
		"Modo oscuro",
		"Nombres de las utilidades",
		"Sin Tailwind",
	]);
	for (const href of await links.evaluateAll((as) => as.map((a) => a.getAttribute("href"))))
		await expect(page.locator(`[id="${href?.slice(1)}"]`)).toHaveCount(1);
});

test("la instalación usa el CodeSnippet de @jotis-me/react, con su resaltado, y no el de Astro", async ({
	page,
}) => {
	await page.goto("/start/install/");
	await expect(page.locator(".astro-code")).toHaveCount(0);
	const blocks = page.locator("[data-code]");
	await expect(blocks).toHaveCount(13);
	await expect(blocks.first().getByRole("button", { name: "Copiar código" })).toBeVisible();
	await expect(blocks.first()).toContainText("bun add @jotis-me/react tailwindcss @tailwindcss/postcss");
	// The `@import` rule of the style sheet has the color of the card (utility-pink-600)
	await expect(blocks.nth(2).locator("span.text-utility-pink-600").first()).toHaveText("@import");
});

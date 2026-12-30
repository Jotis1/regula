// The header of the site on a narrow screen and its menu, which is the one of `HeaderNav`: its four sections with what each
// one has in its side navigation. The theme and the search stay in the bar.
import type { Locator, Page } from "@playwright/test";
import { expect, searchReady, settled, siteHeader, test, themeReady } from "./fixtures";

test.use({ viewport: { width: 390, height: 844 } });

const menuButton = (page: Page) => page.getByRole("button", { name: "Abrir menú" });
const menu = (page: Page) => page.getByRole("dialog", { name: "Secciones", exact: true });

async function openMenu(page: Page) {
	await themeReady(page); // the whole header is one island
	await menuButton(page).click();
	await settled(menu(page));
}

/** Presses a link of a section that has just opened, once it stops moving: a click on a moving link lands beside it. */
async function pressLink(nav: Locator, name: string) {
	const link = nav.getByRole("link", { name, exact: true });
	await settled(link);
	await link.click();
}

test("la cabecera móvil tiene marca, búsqueda, tema y menú, sin las secciones", async ({ page }) => {
	await page.goto("/standards/color/");
	const header = siteHeader(page);
	expect((await header.boundingBox())?.height).toBe(56);
	await expect(header.getByRole("link", { name: "jotis.me", exact: true })).toBeVisible();
	await expect(header.getByRole("button", { name: /Buscar en Regula/ })).toBeVisible();
	await expect(header.getByRole("button", { name: /^Tema/ })).toBeVisible();
	await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
	await expect(page.getByRole("navigation", { name: "Secciones" })).toBeHidden();
	// The desktop side navigation is not shown: it is in the menu
	await expect(page.locator("aside")).toBeHidden();
});

test("el menú atrapa el foco, se cierra con Escape y devuelve el foco al botón", async ({ page }) => {
	await page.goto("/standards/color/");
	await openMenu(page);
	await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
	for (let i = 0; i < 25; i++) {
		await page.keyboard.press("Tab");
		const inside = await menu(page).evaluate((d) => d.contains(document.activeElement));
		expect(inside, `Tab ${i + 1}`).toBe(true);
	}
	await page.keyboard.press("Escape");
	await expect(menu(page)).toBeHidden();
	await expect(menuButton(page)).toBeFocused();
	await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
});

test("the menu has the four sections, and only the one of the current page is open", async ({ page }) => {
	await page.goto("/standards/color/");
	await openMenu(page);
	const nav = menu(page).getByRole("navigation", { name: "Secciones" });
	await expect(nav.getByRole("button")).toHaveText(["Empezar", "Componentes", "Iconos", "Normas"]);
	await expect(nav.getByRole("button", { expanded: true })).toHaveText(["Normas"]);
	await expect(nav.locator("[aria-current]")).toHaveText(["Color"]);
	// There is one search and one theme button, those of the bar
	await expect(nav.getByRole("textbox")).toHaveCount(0);
	await expect(menu(page).getByRole("button", { name: /Buscar en Regula/ })).toHaveCount(1);
	await expect(menu(page).getByRole("button", { name: /^Tema/ })).toHaveCount(1);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(390);
});

test("from a component to the changelog", async ({ page }) => {
	await page.goto("/components/button/");
	await openMenu(page);
	const nav = menu(page).getByRole("navigation", { name: "Secciones" });
	await expect(nav.getByRole("button", { expanded: true })).toHaveText([/^Componentes/, /^Acciones/]);
	await expect(nav.getByRole("link", { name: "Button", exact: true })).toBeInViewport();
	await nav.getByRole("button", { name: "Empezar" }).click();
	await pressLink(nav, "Historial de cambios");
	await expect(page).toHaveURL(/\/changelog\/$/);
});

test("from the home page to a component, and the last ones are in view when the menu opens", async ({
	page,
}) => {
	await page.goto("/");
	await openMenu(page);
	const nav = menu(page).getByRole("navigation", { name: "Secciones" });
	await nav.getByRole("button", { name: "Componentes" }).click();
	await nav.getByRole("button", { name: /^Stream/ }).click();
	await pressLink(nav, "Channel banner");
	await expect(page).toHaveURL(/\/components\/channel-banner\/$/);
	await openMenu(page);
	await expect(nav.getByRole("link", { name: "Channel banner", exact: true })).toBeInViewport({ ratio: 1 });
});

test("the search of the bar opens with the menu open, once", async ({ page }) => {
	await page.goto("/");
	await searchReady(page);
	await openMenu(page);
	await menu(page)
		.getByRole("button", { name: /Buscar en Regula/ })
		.click();
	const search = page.getByRole("dialog", { name: "Buscar en Regula" });
	await expect(search).toHaveCount(1);
	await page.keyboard.press("Escape");
	await expect(search).toHaveCount(0);
	await page.keyboard.press("Control+K");
	await expect(search).toHaveCount(1);
});

/** Chooses a theme in the bar: the one of the page, or the one of the menu when it is open. */
async function choose(page: Page, from: string, to: string, bar = siteHeader(page)) {
	await themeReady(page);
	await bar.getByRole("button", { name: `Tema: ${from}`, exact: true }).click();
	await page.getByRole("menuitemradio", { name: to, exact: true }).click();
	await expect(bar.getByRole("button", { name: `Tema: ${to}`, exact: true })).toBeVisible();
}

test("the theme is chosen in the bar, also with the menu open", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await choose(page, "Sistema", "Claro");
	await openMenu(page);
	await choose(page, "Claro", "Oscuro", menu(page));
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	await page.keyboard.press("Escape");
	await expect(menu(page)).toBeHidden();
	await expect(siteHeader(page).getByRole("button", { name: "Tema: Oscuro", exact: true })).toBeVisible();
});

test("the choice made on a wide screen is there on a narrow one", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.setViewportSize({ width: 1440, height: 900 });
	await page.goto("/");
	await choose(page, "Sistema", "Claro");
	await page.setViewportSize({ width: 390, height: 844 });
	await expect(siteHeader(page).getByRole("button", { name: "Tema: Claro", exact: true })).toBeVisible();
});

test("on a wide screen the menu does not load", async ({ page }) => {
	await page.setViewportSize({ width: 1440, height: 900 });
	const asked: string[] = [];
	page.on("request", (r) => asked.push(r.url()));
	await page.goto("/components/button/");
	await searchReady(page);
	expect(asked.filter((url) => url.includes("SiteHeaderMobile"))).toEqual([]);
});

test("«Sistema» sigue al sistema y borra la elección guardada", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await choose(page, "Sistema", "Oscuro");
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	expect(await page.evaluate(() => localStorage.getItem("regula-theme"))).toBe("dark");

	// With the system in light, "Sistema" goes back to light and stops remembering
	await choose(page, "Oscuro", "Sistema");
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
	expect(await page.evaluate(() => localStorage.getItem("regula-theme"))).toBeNull();

	// And it follows the changes of the system while there is no choice
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	await page.emulateMedia({ colorScheme: "light" });
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
});

test("con una elección guardada el cambio del sistema no manda", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await choose(page, "Sistema", "Claro");
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
	await page.reload();
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
});

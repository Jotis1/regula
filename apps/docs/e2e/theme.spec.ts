// Theme of the site (docs-site, «Tema claro y oscuro»): a selector of three states in the header, with no flash on
// load.
import type { Page } from "@playwright/test";
import { expect, islandOf, settled, siteHeader, test, themeReady } from "./fixtures";

// Notes the theme that <html> already had at the moment <body> appears, before the first paint
const recordThemeAtBody = () => {
	new MutationObserver((_, obs) => {
		if (document.body) {
			const w = window as unknown as { darkAtBody: boolean; choiceAtBody: string | undefined };
			w.darkAtBody = document.documentElement.classList.contains("dark-mode");
			w.choiceAtBody = document.documentElement.dataset.themeChoice;
			obs.disconnect();
		}
	}).observe(document, { childList: true, subtree: true });
};
const darkAtBody = (page: Page) =>
	page.evaluate(() => (window as unknown as { darkAtBody: boolean }).darkAtBody);
const choiceAtBody = (page: Page) =>
	page.evaluate(() => (window as unknown as { choiceAtBody: string | undefined }).choiceAtBody);

/** The button of the selector: its name says what is chosen («Tema: Claro») from the HTML on, before hydration. */
const trigger = (page: Page, elegido: "Sistema" | "Claro" | "Oscuro") =>
	page.getByRole("button", { name: `Tema: ${elegido}`, exact: true });

/** Waits until the island of the selector is hydrated: before that, the button opens nothing. */
const hydrated = themeReady;

/** Opens the selector of the header and chooses an option. */
async function choose(
	page: Page,
	actual: "Sistema" | "Claro" | "Oscuro",
	nueva: "Sistema" | "Claro" | "Oscuro",
) {
	await hydrated(page);
	await trigger(page, actual).click();
	const item = page.getByRole("menuitemradio", { name: nueva, exact: true });
	await settled(item);
	await item.click();
	await expect(page.getByRole("menu")).toBeHidden();
	await expect(trigger(page, nueva)).toBeVisible();
}

test("la primera visita sigue la preferencia del sistema", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "dark" });
	await page.addInitScript(recordThemeAtBody);
	await page.goto("/");
	expect(await darkAtBody(page)).toBe(true);
	expect(await choiceAtBody(page)).toBe("system");
	await page.emulateMedia({ colorScheme: "light" });
	await page.reload();
	expect(await darkAtBody(page)).toBe(false);
});

test("recuerda el tema elegido y carga directamente en él, sin parpadeo", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.addInitScript(recordThemeAtBody);
	await page.goto("/");
	await choose(page, "Sistema", "Oscuro");
	await expect(page.locator("html")).toHaveClass(/dark-mode/);

	await page.reload();
	expect(await darkAtBody(page)).toBe(true);
	// `data-theme-choice` is also there before the first paint: the icon of the button is the right one from the start
	expect(await choiceAtBody(page)).toBe("dark");
	const bg = await page.evaluate(() => getComputedStyle(document.documentElement).backgroundColor);
	expect(bg).toBe("rgb(9, 9, 11)");

	await choose(page, "Oscuro", "Claro");
	await page.reload();
	expect(await darkAtBody(page)).toBe(false);
	expect(await choiceAtBody(page)).toBe("light");
});

test("en escritorio, «Sistema» deja de recordar la elección y sigue al sistema mientras la página está abierta", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await choose(page, "Sistema", "Oscuro");
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	expect(await page.evaluate(() => localStorage.getItem("regula-theme"))).toBe("dark");

	// With the system in light, «Sistema» goes back to light and deletes what was saved
	await choose(page, "Oscuro", "Sistema");
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
	expect(await page.evaluate(() => localStorage.getItem("regula-theme"))).toBeNull();

	// And it follows the changes of the system without a reload
	await page.emulateMedia({ colorScheme: "dark" });
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	await page.emulateMedia({ colorScheme: "light" });
	await expect(page.locator("html")).not.toHaveClass(/dark-mode/);
});

/**
 * What is seen in the button: it has the three icons (in the icon slot of the Button) and the three names, and only the
 * icon and the name of what is chosen must be seen. Returns the visible names and, of the three icons, which ones are
 * seen.
 */
const shownLabels = (page: Page, elegido: "Sistema" | "Claro" | "Oscuro") =>
	trigger(page, elegido).evaluate((b) => {
		const names = ["Sistema", "Claro", "Oscuro"];
		const visible = (el: Element) => getComputedStyle(el).display !== "none";
		return {
			text: [...b.querySelectorAll("span > span:not(.sr-only)")]
				.filter(visible)
				.map((s) => s.textContent),
			icon: [...b.querySelectorAll(":scope > svg")]
				.slice(0, 3)
				.map((s, i) => (visible(s) ? names[i] : null))
				.filter(Boolean),
		};
	});

test("el selector dice lo elegido: opción marcada, icono y nombre en el botón y nombre accesible", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	expect(await shownLabels(page, "Sistema")).toEqual({ text: ["Sistema"], icon: ["Sistema"] });
	// Text and icon centered vertically in the button, as in any Button (before, the text was out of place)
	const offsets = await trigger(page, "Sistema").evaluate((b) => {
		const mid = (r: DOMRect) => r.top + r.height / 2;
		const box = b.getBoundingClientRect();
		// The letters of the name that is seen (not the box that holds them, which could line up with the text out of
		// place)
		const shown = [...b.querySelectorAll("span > span:not(.sr-only)")].find(
			(s) => getComputedStyle(s).display !== "none",
		);
		const range = document.createRange();
		range.selectNodeContents(shown as Element);
		const icon = [...b.querySelectorAll(":scope > svg")].find(
			(s) => getComputedStyle(s).display !== "none",
		);
		return [
			mid(range.getBoundingClientRect()) - mid(box),
			mid((icon as Element).getBoundingClientRect()) - mid(box),
		].map((d) => Math.abs(d));
	});
	for (const d of offsets) expect(d).toBeLessThanOrEqual(1);

	await hydrated(page);
	await trigger(page, "Sistema").click();
	const checked = (name: string) =>
		page.getByRole("menuitemradio", { name, exact: true }).getAttribute("aria-checked");
	expect([await checked("Sistema"), await checked("Claro"), await checked("Oscuro")]).toEqual([
		"true",
		"false",
		"false",
	]);
	await page.keyboard.press("Escape");

	await choose(page, "Sistema", "Claro");
	expect(await shownLabels(page, "Claro")).toEqual({ text: ["Claro"], icon: ["Claro"] });
	await choose(page, "Claro", "Oscuro");
	expect(await shownLabels(page, "Oscuro")).toEqual({ text: ["Oscuro"], icon: ["Oscuro"] });
});

test("el botón dice lo elegido antes de hidratar: sin el JavaScript de las islas, «Oscuro» guardado se ve", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await choose(page, "Sistema", "Oscuro");
	// Without the modules of the islands only the script in <head> runs: the button stays as the server painted it
	await page.route("**/_astro/*.js", (route) => route.abort());
	await page.reload();
	await expect(islandOf(siteHeader(page).getByRole("button", { name: /^Tema/ }))).toHaveAttribute(
		"ssr",
		"",
	);
	expect(await shownLabels(page, "Oscuro")).toEqual({ text: ["Oscuro"], icon: ["Oscuro"] });
});

test("con el teclado: Enter abre, las flechas recorren, Enter elige y el foco vuelve al botón", async ({
	page,
}) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await hydrated(page);
	await trigger(page, "Sistema").focus();
	await page.keyboard.press("Enter");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	await expect(trigger(page, "Oscuro")).toBeFocused();
});

test("cambiar de tema no mueve la búsqueda: el botón, que cambia de ancho, va a su izquierda", async ({
	page,
}) => {
	for (const width of [1440, 390]) {
		await page.setViewportSize({ width, height: 800 });
		await page.goto("/");
		const search = siteHeader(page).getByRole("button", { name: /Buscar/ });
		const before = await search.boundingBox();
		await choose(page, "Sistema", "Claro");
		expect(await search.boundingBox()).toEqual(before);
		await choose(page, "Claro", "Oscuro");
		expect(await search.boundingBox()).toEqual(before);
		await choose(page, "Oscuro", "Sistema");
	}
});

test("una elección guardada con la clave antigua se conserva y pasa a la nueva", async ({ page }) => {
	await page.emulateMedia({ colorScheme: "light" });
	await page.goto("/");
	await page.evaluate(() => localStorage.setItem("regula-tema", "oscuro"));
	await page.reload();
	await expect(page.locator("html")).toHaveClass(/dark-mode/);
	expect(await page.evaluate(() => ({ ...localStorage }))).toEqual({ "regula-theme": "dark" });
});

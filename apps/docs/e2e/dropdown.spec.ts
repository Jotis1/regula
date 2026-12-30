// Dropdown in real Chromium: the search inside the menu does not lose the focus when filtering, and accounts are
// switched with the keyboard. The previews open the menu inline (`defaultOpen`), so the menu that the user opens is the
// one tested.
import { expect, test } from "./fixtures";

test.use({ viewport: { width: 1000, height: 900 } });

const ready = async (page: import("@playwright/test").Page) => {
	await page.goto("/visual/dropdown/");
	await page.waitForFunction(() => {
		const button = document.querySelector("button[aria-haspopup]");
		return !!button && window.islandReady(button);
	});
};

test("con searchable, escribir filtra las opciones y el foco sigue en el buscador", async ({ page }) => {
	await ready(page);
	// The inline menus are closed to leave only what the user opens
	await page.mouse.click(5, 5);
	const search = page.getByRole("searchbox", { name: "Buscar" });
	await expect(search).toBeVisible();
	await search.fill("ven");
	await expect(search).toBeFocused();
	const group = page.getByRole("group", { name: "Equipos" });
	await expect(group.getByRole("menuitem")).toHaveText(["Ventas"]);
	await search.fill("zzz");
	await expect(page.getByText("Sin resultados")).toBeVisible();
});

test("el menú de cuentas se abre con el teclado y cambia de cuenta", async ({ page }) => {
	await ready(page);
	// The breadcrumbs are the last account trigger of the preview and their menu starts closed
	const trigger = page.getByRole("button", { name: /Arthur Dent/ }).last();
	await trigger.focus();
	await page.keyboard.press("Enter");
	const menu = page.getByRole("dialog").getByRole("menu");
	await expect(menu).toBeVisible();
	await expect(menu.getByRole("menuitemradio", { name: /Arthur Dent/ })).toHaveAttribute(
		"aria-checked",
		"true",
	);
	await menu.getByRole("menuitemradio", { name: /Ford Prefect/ }).click();
	await expect(menu).toHaveCount(0);
	await expect(page.getByRole("button", { name: /Ford Prefect/ }).last()).toBeVisible();
});

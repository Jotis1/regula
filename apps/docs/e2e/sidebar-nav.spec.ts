// SidebarNav in real Chromium: the submenus open with the keyboard, the narrow one shows the name in a tooltip and
// opens its second panel, the account card switches account and the menu of the responsive bar opens the navigation.
import type { Page } from "@playwright/test";
import { expect, settled, test } from "./fixtures";

test.use({ viewport: { width: 800, height: 900 } });

// Order of the navigations in the example: simple, narrow, two levels, dividers, subheadings, responsive closed and
// open
const navs = (page: Page) => page.getByRole("navigation", { name: "Principal" });

const ready = async (page: Page) => {
	await page.goto("/visual/sidebar-nav/");
	await page.waitForFunction(() => {
		const button = document.querySelector("nav button[aria-controls]");
		return !!button && window.islandReady(button);
	});
};

test("el submenú se abre y se cierra con Enter y Espacio, y avisa de su estado", async ({ page }) => {
	await ready(page);
	const simple = navs(page).nth(0);
	const toggle = simple.getByRole("button", { name: "Panel" });
	await expect(toggle).toHaveAttribute("aria-expanded", "true");
	await expect(simple.getByRole("link", { name: "Analítica" })).toBeVisible();
	await toggle.focus();
	await page.keyboard.press("Enter");
	await expect(toggle).toHaveAttribute("aria-expanded", "false");
	await expect(simple.getByRole("link", { name: "Analítica" })).toBeHidden();
	await page.keyboard.press("Space");
	await expect(toggle).toHaveAttribute("aria-expanded", "true");
	await expect(simple.getByRole("link", { name: "Analítica" })).toBeVisible();
});

test("estrecho: el nombre de cada icono sale en un tooltip al enfocarlo con el teclado", async ({ page }) => {
	await ready(page);
	const slim = navs(page).nth(1);
	const link = slim.getByRole("link", { name: "Calendario" });
	await link.focus();
	await page.keyboard.press("Shift+Tab");
	await page.keyboard.press("Tab");
	await expect(link).toBeFocused();
	await expect(page.getByRole("tooltip")).toHaveText("Calendario");
	await page.keyboard.press("Escape");
	await expect(page.getByRole("tooltip")).toHaveCount(0);
});

test("estrecho: el elemento con submenú abre y cierra el segundo panel con el teclado", async ({ page }) => {
	await ready(page);
	const slim = navs(page).nth(1);
	const parent = slim.getByRole("button", { name: "Panel" });
	const panel = slim.getByRole("group", { name: "Panel" });
	await expect(parent).toHaveAttribute("aria-expanded", "true");
	await expect(panel.getByRole("link", { name: "Resumen" })).toBeVisible();
	await parent.focus();
	await page.keyboard.press("Enter");
	await expect(parent).toHaveAttribute("aria-expanded", "false");
	await expect(panel.getByRole("link", { name: "Resumen" })).toBeHidden();
	await page.keyboard.press("Enter");
	await expect(panel.getByRole("link", { name: "Resumen" })).toBeVisible();
});

test("dos niveles: elegir otro elemento con submenú cambia lo que enseña el panel", async ({ page }) => {
	await ready(page);
	const dual = navs(page).nth(2);
	await expect(dual.getByRole("button", { name: "Panel" })).toHaveAttribute("aria-expanded", "true");
	await expect(dual.getByRole("link", { name: "De usuarios" })).toBeVisible();
	await dual.getByRole("button", { name: "Panel" }).click();
	await expect(dual.getByRole("link", { name: "De usuarios" })).toBeHidden();
});

test("la tarjeta de cuenta cambia de cuenta desde el menú", async ({ page }) => {
	await ready(page);
	const simple = navs(page).nth(0);
	const card = simple.getByRole("button", { name: /Arthur Dent/ });
	await card.click();
	await page.getByRole("menuitemradio", { name: /Ford Prefect/ }).click();
	await expect(simple.getByRole("button", { name: /Ford Prefect/ })).toBeVisible();
});

test("adaptable: el botón de menú abre y cierra la navegación en pantalla estrecha", async ({ page }) => {
	await page.setViewportSize({ width: 390, height: 900 });
	await ready(page);
	const bar = navs(page).nth(5);
	const open = bar.getByRole("button", { name: "Abrir menú" });
	await expect(open).toHaveAttribute("aria-expanded", "false");
	await expect(bar.getByRole("link", { name: "Documentos" })).toBeHidden();
	await open.click();
	const menu = page.getByRole("dialog", { name: "Principal" });
	await settled(menu);
	await expect(menu.getByRole("link", { name: "Documentos" })).toBeVisible();
	await menu.getByRole("button", { name: "Cerrar menú" }).click();
	await expect(menu).toHaveCount(0);
	await expect(open).toBeFocused();
});

// The panels of HeaderNav in Chromium: the menu opens with the keyboard, the focus goes in and Escape returns it, on
// desktop (at full width) and on mobile.
import type { Page } from "@playwright/test";
import { expect, test } from "./fixtures";

const hydrated = (page: Page) =>
	page.waitForFunction(() => [...document.querySelectorAll("button")].some((b) => window.islandReady(b)));

test.describe("escritorio", () => {
	test.use({ viewport: { width: 1440, height: 900 } });
	test("a todo el ancho: Enter abre, el foco entra y Escape lo devuelve", async ({ page }) => {
		await page.goto("/visual/header-nav/");
		await hydrated(page);
		// The mobile header of the last demo is hidden: the first visible «Producto» button is a desktop one
		const trigger = page.getByRole("button", { name: "Producto" }).filter({ visible: true }).nth(3);
		await trigger.focus();
		await page.keyboard.press("Enter");
		const dialog = page.getByRole("dialog", { name: "Producto" });
		await expect(dialog).toBeVisible();
		await expect.poll(() => dialog.evaluate((d) => d.contains(document.activeElement))).toBe(true);
		await page.keyboard.press("Escape");
		await expect(dialog).toHaveCount(0);
		await expect(trigger).toBeFocused();
	});
});

test.describe("móvil", () => {
	test.use({ viewport: { width: 390, height: 844 } });
	test("el botón de menú abre el menú, se despliega un apartado y Escape devuelve el foco", async ({
		page,
	}) => {
		await page.goto("/visual/header-nav/");
		await hydrated(page);
		const open = page.getByRole("button", { name: "Abrir menú" }).filter({ visible: true }).last();
		await open.focus();
		await page.keyboard.press("Enter");
		const dialog = page.getByRole("dialog", { name: "Principal" });
		await expect(dialog).toBeVisible();
		const section = dialog.getByRole("button", { name: "Recursos" });
		await section.click();
		await expect(section).toHaveAttribute("aria-expanded", "true");
		await expect(dialog.getByRole("link", { name: /Blog/ })).toBeVisible();
		await page.keyboard.press("Escape");
		await expect(dialog).toHaveCount(0);
		await expect(open).toBeFocused();
	});
});

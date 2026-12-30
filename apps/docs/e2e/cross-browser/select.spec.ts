// Select in Chromium, Firefox and WebKit: open the list, choose with the mouse and with the keyboard, and the value
// reaching the hidden <select> that React Aria renders for forms (what is sent with `name`).
import type { Page } from "@playwright/test";
import { expect, test } from "../fixtures";

const open = async (page: Page) => {
	await page.goto("/visual/select/");
	// Really hydrated: without the React props attached to the button, pressing opens nothing.
	await page.waitForFunction(() => {
		const button = document.querySelector("button[aria-haspopup=listbox]");
		return !!button && window.islandReady(button);
	});
	// The example has a list open from the start: Escape, pressed inside it, closes it (WebKit does not receive it
	// without focus).
	await page.getByRole("listbox").press("Escape");
	await expect(page.getByRole("listbox")).toHaveCount(0);
	const field = page.getByRole("button", { name: /Categoría/ }).first();
	const hidden = page.locator("select").first();
	return { field, hidden };
};

test("el ratón abre la lista, elige y el valor llega al <select> oculto", async ({ page }) => {
	const { field, hidden } = await open(page);
	await expect(field).toContainText("Elige una");
	await field.click();
	await expect(page.getByRole("listbox")).toBeVisible();
	await page.getByRole("option", { name: "Ocio" }).click();
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await expect(field).toContainText("Ocio");
	await expect(field).toBeFocused();
	await expect(hidden).toHaveValue("Ocio");
});

test("el teclado abre con ↓, elige con Enter y Escape cierra sin cambiar", async ({ page }) => {
	const { field, hidden } = await open(page);
	await field.focus();
	await page.keyboard.press("ArrowDown");
	await expect(page.getByRole("listbox")).toBeVisible();
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Enter");
	await expect(field).toContainText(/Hogar|Transporte/);
	const chosen = await hidden.inputValue();
	expect(chosen).not.toBe("");
	await page.keyboard.press("ArrowDown");
	await page.keyboard.press("Escape");
	await expect(page.getByRole("listbox")).toHaveCount(0);
	await expect(hidden).toHaveValue(chosen);
});

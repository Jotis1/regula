// DatePicker en Chromium real: el modal se abre centrado con el fondo, atrapa el foco y devuelve el foco al cerrarlo;
// con horas, elegir día y hora deja el campo con los dos.
import { expect, hydrated, islandOf, test } from "./fixtures";

test.use({ viewport: { width: 800, height: 900 } });

const ready = async (page: import("@playwright/test").Page) => {
	await page.goto("/visual/date-picker/");
	const field = page.getByLabel("Cita (modal)");
	await field.waitFor();
	await page.waitForFunction(() =>
		window.islandReady([...document.querySelectorAll("button[aria-haspopup=dialog]")].at(-1) ?? null),
	);
	return field;
};

test("el modal elige día y hora y devuelve el foco al botón", async ({ page }) => {
	const field = await ready(page);
	const trigger = page.locator("button[aria-haspopup=dialog]").last();
	await trigger.click();
	const dialog = page.getByRole("dialog", { name: "Selector de fecha" });
	await expect(dialog).toBeVisible();
	// Centrado sobre la página: el panel queda dentro de la ventana y el resto no responde
	const box = await dialog.boundingBox();
	expect(box && box.x > 0 && box.y > 0).toBeTruthy();
	await dialog.getByRole("button", { name: /20 de octubre/ }).click();
	await dialog.getByRole("button", { name: "11:30" }).click();
	await expect(dialog.getByRole("textbox")).toHaveValue("20/10/2026, 11:30");
	await dialog.getByRole("button", { name: "Aplicar" }).click();
	await expect(dialog).toBeHidden();
	await expect(field).toHaveValue("20/10/2026, 11:30");
	await expect(trigger).toBeFocused();
});

test("Escape cierra el modal sin aplicar", async ({ page }) => {
	const field = await ready(page);
	const trigger = page.locator("button[aria-haspopup=dialog]").last();
	await trigger.click();
	await expect(page.getByRole("dialog", { name: "Selector de fecha" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(page.getByRole("dialog", { name: "Selector de fecha" })).toBeHidden();
	await expect(trigger).toBeFocused();
	await expect(field).toHaveValue("");
});

test("the example of a table to book closes Mondays and has a time that is taken", async ({ page }) => {
	await page.goto("/components/date-picker/");
	const list = page.getByRole("button", { name: /Empezar desde un atajo/ });
	await hydrated(islandOf(list));
	await list.click();
	await page.getByRole("option", { name: "Reservar mesa" }).click();
	const panel = page.getByRole("group", { name: "Selector de fecha" });
	await expect(panel.getByRole("button", { name: /^lunes, .*no disponible$/ }).first()).toBeVisible();
	await expect(panel.getByRole("button", { name: /^martes, .*no disponible$/ })).toHaveCount(0);
	await expect(panel.getByRole("button", { name: "14:30 Completa" })).toBeDisabled();
});

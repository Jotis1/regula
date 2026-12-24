// DatePicker in Chromium, Firefox and WebKit: the caret, the paste and the lists depend on each browser.
import type { Page } from "@playwright/test";
import { expect, settled, test } from "../fixtures";

const open = async (page: Page) => {
	await page.goto("/visual/date-picker/");
	const field = page.getByLabel("Fecha de nacimiento");
	await field.waitFor();
	await page.waitForFunction(() => window.islandReady(document.querySelector('input[name="nacimiento"]')));
	const sent = page.locator('input[name="nacimiento"]');
	return { field, sent };
};

/** Real copy and paste, with the keyboard: Firefox does not let a scripted `paste` event be read. */
async function paste(page: Page, text: string) {
	const field = page.getByLabel("Fecha de nacimiento");
	await page.evaluate((value) => {
		document.getElementById("clipboard-source")?.remove();
		const source = document.createElement("input");
		source.id = "clipboard-source";
		source.value = value;
		document.body.append(source);
	}, text);
	const source = page.locator("#clipboard-source");
	// The three browsers run at once and can share the clipboard of the system: if another one copies in between, again
	await expect(async () => {
		await field.fill("");
		await source.selectText();
		await page.keyboard.press("ControlOrMeta+c");
		await field.focus();
		await page.keyboard.press("ControlOrMeta+v");
		await expect(field).toHaveValue("14/03/1989", { timeout: 500 });
	}).toPass();
}

test("typing only the digits puts the separators, and changing one does not move the rest", async ({
	page,
}) => {
	const { field, sent } = await open(page);
	await expect(field).toHaveAttribute("inputmode", "numeric");
	await field.focus();
	await page.keyboard.type("14031989");
	await expect(field).toHaveValue("14/03/1989");
	await expect(sent).toHaveValue("1989-03-14");
	await field.evaluate((el: HTMLInputElement) => el.setSelectionRange(2, 2));
	await page.keyboard.press("Backspace");
	await page.keyboard.type("5");
	await expect(field).toHaveValue("15/03/1989");
	await expect(sent).toHaveValue("1989-03-15");
	for (let i = 0; i < 10; i++)
		await page.keyboard.press("End").then(() => page.keyboard.press("Backspace"));
	await expect(field).toHaveValue("");
});

test("pasting a date with dots or in ISO", async ({ page }) => {
	const { sent } = await open(page);
	for (const text of ["14.3.1989", "1989-03-14"]) {
		await paste(page, text);
		await expect(sent).toHaveValue("1989-03-14");
	}
});

test("a date that does not exist stays as typed, with its error, and is not sent", async ({ page }) => {
	const { field, sent } = await open(page);
	await field.focus();
	await page.keyboard.type("31021989");
	await page.keyboard.press("Tab");
	await expect(field).toHaveValue("31/02/1989");
	await expect(page.getByText("Esa fecha no existe.")).toBeVisible();
	await expect(sent).toHaveValue("");
	expect(await field.evaluate((el: HTMLInputElement) => el.checkValidity())).toBe(false);
});

test("a far date in the calendar: year, month and day", async ({ page }) => {
	const { field, sent } = await open(page);
	await page.getByRole("button", { name: "Elegir fecha" }).first().click();
	const dialog = page.getByRole("dialog", { name: "Selector de fecha" });
	const year = dialog.getByRole("combobox", { name: "Año" });
	await settled(year);
	await year.click();
	const list = page.getByRole("listbox");
	await expect(list).toBeVisible();
	// Two hundred years scroll inside the list, instead of covering the screen
	expect((await list.boundingBox())?.height).toBeLessThan(288.5);
	await expect(page.getByRole("option", { name: "2026" })).toBeInViewport();
	await page.keyboard.press("Escape");
	await expect(list).toBeHidden();
	await expect(dialog).toBeVisible();
	await year.fill("198");
	await expect(page.getByRole("option")).toHaveCount(10);
	// The whole year is in view, in the field and in the list
	for (const el of [year, page.getByRole("option", { name: "1989" }).getByText("1989").first()])
		expect(await el.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
	const found = page.getByRole("option", { name: "1989" });
	await settled(found);
	await found.click();
	await expect(year).toHaveValue("1989");
	expect(await year.evaluate((e) => e.scrollWidth - e.clientWidth)).toBeLessThanOrEqual(0);
	await dialog.getByRole("button", { name: /Mes$/ }).click();
	const march = page.getByRole("option", { name: "Marzo" });
	await settled(march);
	await march.click();
	await dialog.getByRole("button", { name: /14 de marzo de 1989/ }).click();
	await dialog.getByRole("button", { name: "Aplicar" }).click();
	await expect(dialog).toBeHidden();
	await expect(field).toHaveValue("14/03/1989");
	await expect(sent).toHaveValue("1989-03-14");
});

test("a date and its time, one after the other", async ({ page }) => {
	await open(page);
	const field = page.getByLabel("Empieza");
	await field.fill("");
	await page.keyboard.type("160420281030");
	await expect(field).toHaveValue("16/04/2028, 10:30");
	await expect(page.locator('input[name="empieza"]')).toHaveValue("2028-04-16T10:30");
});

test("a typed range shows in the calendar", async ({ page }) => {
	await open(page);
	const start = page.getByLabel("Inicio");
	const panel = page.getByRole("group", { name: "Selector de fecha" }).filter({ has: start });
	await start.fill("");
	await page.keyboard.type("01032026");
	await expect(start).toHaveValue("01/03/2026");
	await expect(panel.getByRole("button", { name: /Mes$/ })).toHaveText("Marzo");
	await panel.getByLabel("Fin").fill("");
	await page.keyboard.type("28022026");
	await expect(panel.getByRole("alert")).toHaveText("El fin no puede ser anterior al inicio.");
	await expect(panel.getByRole("button", { name: "Aplicar" })).toBeDisabled();
});

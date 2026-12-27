// DatePicker, ColorPicker and TextEditor in the three browsers: what fits in a phone, the paste and the keyboard.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number) => {
	await page.setViewportSize({ width, height: 800 });
	await page.goto("/visual/date-color-editor-test/");
	await hydrated(page.locator("astro-island"));
};

/** Nothing sticks out of the screen: not the page, not the panel, not one of its controls that does not scroll. */
const fits = async (page: Page, panel: Locator) => {
	await settled(panel);
	expect(await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth)).toBe(0);
	const out = await panel.evaluate((el) => {
		const names: string[] = [];
		for (const c of el.querySelectorAll<HTMLElement>("button, input:not(.sr-only), [role=button], th")) {
			const box = c.getBoundingClientRect();
			const row = c.closest(".overflow-x-auto, .max-sm\\:overflow-x-auto");
			if (!row && box.width > 1 && (box.left < 0 || box.right > window.innerWidth))
				names.push(c.getAttribute("aria-label") ?? c.textContent ?? "");
		}
		return names;
	});
	expect(out).toEqual([]);
};

test("the panel of dates fits in a screen of 320 px, with presets, with a range and with times", async ({
	page,
}) => {
	await open(page, 320);
	const dialog = page.getByRole("dialog", { name: "Selector de fecha" });
	const openers = [
		page.getByRole("button", { name: /^Periodo/ }),
		page.getByRole("button", { name: /^Comparar con/ }),
		page.getByRole("button", { name: "Elegir fecha", exact: true }),
	];
	for (const opener of openers) {
		await opener.click();
		await expect(dialog.getByRole("columnheader", { includeHidden: true })).toHaveCount(7);
		await fits(page, dialog);
		// The month and the year are read whole
		for (const el of [
			dialog.getByRole("button", { name: /Mes$/ }),
			dialog.getByRole("combobox", { name: "Año" }),
		])
			expect(
				await el.evaluate((e) =>
					Math.max(
						...[e, ...e.querySelectorAll("*")].map(
							(x) => x.scrollWidth - x.clientWidth * +!!x.clientWidth,
						),
					),
				),
			).toBeLessThanOrEqual(1);
		await page.keyboard.press("Escape");
		await expect(dialog).toBeHidden();
	}
	// The last preset is reached in its row
	await openers[0]?.click();
	await dialog.getByRole("button", { name: "Este año" }).click();
	await dialog.getByRole("button", { name: "Aplicar" }).click();
	await expect(page.getByRole("button", { name: /^Periodo 1 ene 2026/ })).toBeFocused();
});

test("a required range stops the form, takes the focus and says why", async ({ page }) => {
	await open(page, 1000);
	const field = page.getByRole("button", { name: /^Periodo/ });
	await page.getByRole("button", { name: "Enviar" }).click();
	await expect(field).toBeFocused();
	await expect(field).toHaveAccessibleDescription(/^obligatorio \S/);
	await expect(page.getByText(/^Enviado/)).toHaveText("Enviado 0");
});

test("the color fits in its column and its panel in a phone", async ({ page }) => {
	await open(page, 320);
	const field = page.getByRole("button", { name: /^Color de la etiqueta/ });
	expect((await field.boundingBox())?.width).toBe(240);
	await field.click();
	await fits(page, page.getByRole("dialog", { name: "Color de la etiqueta" }));
});

test("a paste keeps the bold and the list, and takes the letter and the color of the editor", async ({
	page,
	browserName,
}) => {
	await open(page, 1000);
	const area = page.getByRole("textbox", { name: "Notas" });
	// WebKit in Windows does not give the HTML of the clipboard: only the text goes in
	const plain = browserName === "webkit" && process.platform === "win32";
	// The three browsers run at once and can share the clipboard of the system: if another one copies in between, again
	await expect(async () => {
		await page.locator("#source").evaluate((el) => {
			(el as HTMLElement).focus();
			getSelection()?.selectAllChildren(el);
		});
		await page.keyboard.press("ControlOrMeta+c");
		await area.fill("");
		await area.focus();
		await page.keyboard.press("ControlOrMeta+v");
		await expect(area).toContainText(/Pegado\saquí\s*Uno/, { timeout: 500 });
	}).toPass();
	if (!plain) {
		await expect(area.locator("b")).toHaveText("aquí");
		await expect(area.locator("li")).toHaveText("Uno");
	}
	const styles = await area.evaluate((el) => {
		const all = [el, ...el.querySelectorAll("*")].map((e) => {
			const s = getComputedStyle(e);
			return `${s.fontFamily} ${s.fontSize} ${s.color}`;
		});
		return new Set(all).size;
	});
	expect(styles).toBe(1);
	await page.keyboard.press("ControlOrMeta+z");
	await expect(area).not.toContainText("Uno");
});

test("a link is put, changed and taken away from its panel", async ({ page }) => {
	await open(page, 320);
	const area = page.getByRole("textbox", { name: "Notas" });
	const link = page.getByRole("button", { name: "Enlace" }).first();
	const panel = page.getByRole("dialog", { name: "Enlace" });
	const address = panel.getByLabel("Dirección del enlace");
	await area.click();
	await page.keyboard.type("Ver Jotis");
	for (let i = 0; i < 5; i++) await page.keyboard.press("Shift+ArrowLeft");
	await link.click();
	await expect(address).toBeFocused();
	await fits(page, panel);
	await page.keyboard.type("javascript:alert(1)");
	await page.keyboard.press("Enter");
	await expect(address).toHaveAccessibleDescription(/^Escribe una dirección web/);
	await expect(area.locator("a")).toHaveCount(0);
	await address.fill("jotis.me");
	await page.keyboard.press("Enter");
	await expect(area.locator("a")).toHaveText("Jotis");
	await expect(area.locator("a")).toHaveAttribute("href", "https://jotis.me");
	await expect(area).toBeFocused();
	await expect(panel).toBeHidden();

	// The cursor in the middle of the link is enough
	await page.keyboard.press("ArrowRight");
	await page.keyboard.press("ArrowLeft");
	await page.keyboard.press("ArrowLeft");
	await expect(link).toHaveAttribute("aria-pressed", "true");
	await page.keyboard.press("ControlOrMeta+k");
	await expect(address).toHaveValue("https://jotis.me");
	await address.fill("https://regula.jotis.me/");
	await page.keyboard.press("Enter");
	await expect(area.locator("a")).toHaveAttribute("href", "https://regula.jotis.me/");
	await expect(area.locator("a")).toHaveText("Jotis");
	await expect(panel).toBeHidden();
	await link.click();
	await panel.getByRole("button", { name: "Quitar enlace" }).click();
	await expect(area.locator("a")).toHaveCount(0);
	await expect(area).toHaveText("Ver Jotis");
});

test("Escape gives the selection back, and an image keeps its description", async ({ page }) => {
	await open(page, 1000);
	const area = page.getByRole("textbox", { name: "Con imágenes" });
	await area.click();
	await page.keyboard.type("Plano");
	await page.keyboard.press("ControlOrMeta+a");
	await page.keyboard.press("ControlOrMeta+k");
	await expect(page.getByRole("dialog", { name: "Enlace" })).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(area).toBeFocused();
	await expect.poll(() => page.evaluate(() => getSelection()?.toString().trim())).toBe("Plano");
	await page.keyboard.press("ArrowRight");
	await page.getByRole("button", { name: "Insertar imagen" }).click();
	await page.keyboard.type("/favicon.svg");
	await page.keyboard.press("Tab");
	await page.keyboard.type("Plano de la sala");
	await page.keyboard.press("Enter");
	await expect(area.locator("img")).toHaveAttribute("alt", "Plano de la sala");
	await expect(area.locator("img")).toHaveAttribute("src", "/favicon.svg");
	await expect(area).toHaveText("Plano");
});

test("in the floating bar, the panel comes out of its button and the bar waits", async ({ page }) => {
	await open(page, 1000);
	const area = page.getByRole("textbox", { name: "Flotante" });
	await area.click();
	await page.keyboard.type("Jotis");
	await page.keyboard.press("ControlOrMeta+a");
	const bar = area.locator("xpath=..").getByRole("toolbar");
	await bar.getByRole("button", { name: "Enlace" }).click();
	const panel = page.getByRole("dialog", { name: "Enlace" });
	await expect(panel.getByLabel("Dirección del enlace")).toBeFocused();
	await expect(area.locator("xpath=..").locator("[role=toolbar]")).toHaveCount(1);
	await page.keyboard.type("jotis.me");
	await page.keyboard.press("Enter");
	await expect(area.locator("a")).toHaveAttribute("href", "https://jotis.me");
});

test("the help text comes back when all is erased, and the counter says how many are left over", async ({
	page,
}) => {
	await open(page, 1000);
	const area = page.getByRole("textbox", { name: "Notas" });
	const status = page.locator("span[role=status]");
	const help = () => area.evaluate((el) => getComputedStyle(el, "::before").content);
	expect(await help()).toContain("Escribe aquí");
	await area.click();
	await page.keyboard.type("Veintitrés letras justo");
	await expect(status).toHaveText("Sobran 3 caracteres");
	expect(await help()).not.toContain("Escribe aquí");
	await page.keyboard.press("ControlOrMeta+a");
	await page.keyboard.press("Delete");
	await expect.poll(help).toContain("Escribe aquí");
	await expect(page.getByLabel("HTML")).toHaveText("");
	await expect(status).toHaveText("");
});

test("the bar of the editor is one stop of the keyboard, also with lists", async ({ page }) => {
	await open(page, 1000);
	const bar = page.getByRole("toolbar").nth(1);
	await bar.getByRole("button", { name: "Tipo de letra" }).focus();
	await page.keyboard.press("ArrowRight");
	await page.keyboard.press("ArrowRight");
	await expect(bar.getByRole("button", { name: "Negrita" })).toBeFocused();
	await page.keyboard.press("Tab");
	await expect(page.getByRole("textbox", { name: "Con imágenes" })).toBeFocused();
	await page.keyboard.press("Shift+Tab");
	await expect(bar.getByRole("button", { name: "Negrita" })).toBeFocused();
});

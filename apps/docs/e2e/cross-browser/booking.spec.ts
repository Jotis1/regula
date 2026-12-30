// What an app of bookings showed, in the three browsers: the keyboard, the widths and the calendar with closed days.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width = 1280) => {
	await page.setViewportSize({ width, height: 900 });
	await page.goto("/visual/booking-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
};
const boxOf = async (l: Locator) => {
	const b = await l.boundingBox();
	if (!b) throw new Error("it is not seen");
	return b;
};
const dayOf = (panel: Locator, day: number) =>
	panel.getByRole("button", { name: new RegExp(`\\b${day} de octubre de 2026`) });
const shadowOf = (l: Locator) => l.evaluate((el) => getComputedStyle(el).boxShadow);

test("two groups that share a value are reached with the keyboard, with nothing chosen and with one", async ({
	page,
}) => {
	await open(page);
	const radio = (name: string) => page.locator("[data-times]").getByRole("radio", { name });
	await page.getByRole("button", { name: "Antes" }).focus();
	await page.keyboard.press("Tab");
	await expect(radio("14:30")).toBeFocused();
	await expect(radio("14:30")).not.toBeChecked();
	await page.keyboard.press("Tab");
	await expect(radio("20:30")).toBeFocused();
	await page.keyboard.press("Space");
	await expect(page.locator("[data-times]")).toHaveAttribute("data-times", "20:30");
	await page.keyboard.press("Shift+Tab");
	await expect(radio("14:30")).toBeFocused();
	await page.keyboard.press("Space");
	await expect(radio("14:30")).toBeChecked();
	await expect(radio("20:30")).not.toBeChecked();
});

test("with an error, the options that are not chosen have a border of their own, and the chosen one keeps its", async ({
	page,
}) => {
	await open(page);
	const inside = (group: string, radio: string) => {
		const label = page
			.getByRole("radiogroup", { name: group })
			.locator("label")
			.filter({ hasText: radio });
		return group === "En lista" ? label.locator("span[aria-hidden]").first() : label;
	};
	for (const group of ["En lista", "En tarjetas"]) {
		const color = await page.evaluate(() => {
			const probe = document.createElement("i");
			probe.style.color = "var(--border-error_subtle)";
			document.body.append(probe);
			const { color } = getComputedStyle(probe);
			probe.remove();
			return color;
		});
		await expect.poll(() => shadowOf(inside(group, "21:30")), group).toContain(color);
		expect(await shadowOf(inside(group, "20:30")), group).not.toContain(color);
	}
	const icon = (name: string) => boxOf(page.getByLabel(name).locator("xpath=..").locator("svg"));
	expect((await icon("Correo")).x).toBeCloseTo((await icon("Nombre")).x, 0);
});

test("the hint of a FieldGroup is above its fields, and the error below", async ({ page }) => {
	await open(page);
	const group = page.getByRole("group", { name: "Alergias" });
	const [title, hint, field, last, error] = await Promise.all(
		[
			group.locator("legend"),
			group.getByText("Las de cualquiera de la mesa."),
			group.getByText("Gluten"),
			group.getByRole("textbox", { name: "Otras" }),
			group.getByText("Elige alguna."),
		].map(boxOf),
	);
	const tops = [title, hint, field, last, error].map((b) => b?.y ?? 0);
	expect(tops).toEqual([...tops].sort((a, b) => a - b));
	expect(hint?.y).toBeGreaterThanOrEqual((title?.y ?? 0) + (title?.height ?? 0));
});

test("the search of FilterBar fills its row in a narrow bar, and the app empties it", async ({ page }) => {
	await open(page);
	const bar = (name: string) => page.locator(`[data-bar="${name}"]`);
	const field = (name: string) => bar(name).getByRole("textbox", { name: "Buscar" });
	const frame = (name: string) => boxOf(field(name).locator("xpath=.."));
	expect((await frame("narrow")).width).toBeCloseTo(328, 0);
	expect((await frame("wide")).width).toBeCloseTo(296, 0);
	const wide = await boxOf(bar("wide"));
	const last = await boxOf(bar("wide").getByRole("button", { name: "Quitar filtros" }));
	expect(last.x + last.width).toBeCloseTo(wide.x + wide.width, 0);
	// Its box has no width to give: the bar stays narrow, but it can be used
	expect((await frame("row")).width).toBeGreaterThanOrEqual(256);
	await field("narrow").fill("zzz");
	await expect(field("narrow")).toHaveValue("zzz");
	await bar("narrow").getByRole("button", { name: "Quitar filtros" }).click();
	await expect(field("narrow")).toHaveValue("");
});

for (const width of [360, 768, 1000, 1280])
	test(`Footer starts where the page does, at ${width} px`, async ({ page }) => {
		await open(page, width);
		const [title, brand] = await Promise.all(
			["page", "footer"].map((edge) => boxOf(page.locator(`[data-edge="${edge}"]`))),
		);
		expect(brand?.x).toBeCloseTo(title?.x ?? 0, 0);
	});

test("a closed day is crossed out, and is not chosen with the mouse nor with the keyboard", async ({
	page,
}) => {
	await open(page);
	const panel = page.getByRole("group", { name: "Mesa" });
	const box = panel.getByRole("textbox", { name: "Elegir fecha" });
	const monday = dayOf(panel, 12);
	await expect(monday).toHaveAccessibleName(/no disponible$/);
	await expect(monday).toHaveCSS("text-decoration-line", "line-through");
	await expect(dayOf(panel, 13)).toHaveCSS("text-decoration-line", "none");
	await monday.click({ force: true });
	await expect(box).toHaveValue("");
	await dayOf(panel, 13).click();
	await page.keyboard.press("ArrowLeft");
	await expect(monday).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(box).toHaveValue("13/10/2026");
	await page.keyboard.press("ArrowLeft");
	await page.keyboard.press("Enter");
	await expect(box).toHaveValue("11/10/2026");
});

test("a range stops at a closed day", async ({ page }) => {
	await open(page);
	const panel = page.getByRole("group", { name: "Vacaciones" });
	await dayOf(panel, 14).click();
	await dayOf(panel, 20).click({ force: true });
	await dayOf(panel, 17).click();
	await expect(panel.getByRole("textbox", { name: "Inicio" })).toHaveValue("14/10/2026");
	await expect(panel.getByRole("textbox", { name: "Fin" })).toHaveValue("17/10/2026");
	await panel.getByRole("textbox", { name: "Fin" }).fill("20/10/2026");
	await expect(panel.getByRole("alert")).toHaveText("Hay días no disponibles entre esas fechas.");
	await expect(panel.getByRole("button", { name: "Aplicar" })).toBeDisabled();
});

for (const width of [320, 1280])
	test(`booking in the modal at ${width} px: the time goes away on a day that does not have it`, async ({
		page,
	}) => {
		await open(page, width);
		await page.getByRole("button", { name: "Elegir fecha" }).first().click();
		const panel = page.getByRole("dialog", { name: "Selector de fecha" });
		await settled(panel);
		const time = (name: string | RegExp) => panel.getByRole("button", { name });
		const { x, width: wide } = await boxOf(panel);
		expect(x).toBeGreaterThanOrEqual(0);
		expect(x + wide).toBeLessThanOrEqual(width);
		await dayOf(panel, 15).click();
		await time("14:30").click();
		await expect(time("14:30")).toHaveAttribute("aria-pressed", "true");
		// Saturday: 14:30 is taken
		await dayOf(panel, 17).click();
		const taken = time("14:30 Completa");
		await expect(taken).toBeDisabled();
		await expect(taken).toHaveAttribute("aria-pressed", "false");
		await expect(time("Aplicar")).toBeDisabled();
		// Its note is whole, inside its button
		const note = await boxOf(taken.getByText("Completa"));
		const button = await boxOf(taken);
		expect(note.x).toBeGreaterThanOrEqual(button.x);
		expect(note.x + note.width).toBeLessThanOrEqual(button.x + button.width);
		await time("13:30").focus();
		await page.keyboard.press("Tab");
		await expect(time("20:30")).toBeFocused();
		await page.keyboard.press("Enter");
		await time("Aplicar").click();
		await expect(panel).toBeHidden();
		await expect(page.locator("[data-applied]")).toHaveAttribute("data-applied", "17 20:30");
	});

for (const [name, height] of [
	["Elegir fecha", 420],
	["Abrir desplegable", 700],
] as const)
	test(`in a short window, the panel of «${name}» fits and its buttons are in view`, async ({ page }) => {
		await open(page, 390);
		await page.setViewportSize({ width: 390, height });
		const opener = page.getByRole("button", { name }).first();
		// In the middle, neither above nor below has room for the whole panel
		await opener.evaluate((el) => el.scrollIntoView({ block: "center" }));
		await opener.click();
		const panel = page.getByRole("dialog", { name: "Selector de fecha" });
		await settled(panel);
		for (const part of [panel, panel.getByRole("button", { name: "Aplicar" })]) {
			const { y, height: tall } = await boxOf(part);
			expect(y).toBeGreaterThanOrEqual(0);
			expect(y + tall).toBeLessThanOrEqual(height);
		}
		// The last week is reached, and the buttons do not cover it
		const last = dayOf(panel, 31);
		await last.focus();
		await last.click();
		await expect(panel.getByRole("button", { name: "Aplicar" })).toBeEnabled({
			enabled: name !== "Elegir fecha",
		});
	});

test("a closed day typed in the field says so, and the app does not get it", async ({ page }) => {
	await open(page);
	const field = page.getByLabel("Día de la reserva");
	await field.fill("12/10/2026, 14:30");
	await page.keyboard.press("Tab");
	await expect(page.getByText("Ese día no está disponible.")).toBeVisible();
	await expect(field).toHaveValue("12/10/2026, 14:30");
	await expect(page.locator("[data-applied]")).toHaveAttribute("data-applied", "");
});

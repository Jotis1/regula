// The navigation components in the three browsers: what does not fit scrolls inside, and the page never moves sideways.
import type { Locator, Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number, height = 800) => {
	await page.setViewportSize({ width, height });
	await page.goto("/visual/navigation-test/");
	await hydrated(page.locator("astro-island"));
};
const sideways = (page: Page) =>
	page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
const box = async (el: Locator) => {
	const b = await el.boundingBox();
	if (!b) throw new Error("it is not on the page");
	return { ...b, right: b.x + b.width, bottom: b.y + b.height };
};
/**
 * Whole inside another one, or inside the screen. Half a pixel is the rounding of the browser. It tries again because a
 * list scrolls a moment after its option takes the focus.
 */
const inside = (el: Locator, outer: { x: number; y: number; right: number; bottom: number }) =>
	expect(async () => {
		const b = await box(el);
		expect(b.x).toBeGreaterThanOrEqual(outer.x - 0.5);
		expect(b.y).toBeGreaterThanOrEqual(outer.y - 0.5);
		expect(b.right).toBeLessThanOrEqual(outer.right + 0.5);
		expect(b.bottom).toBeLessThanOrEqual(outer.bottom + 0.5);
	}).toPass({ timeout: 5000 });
const screen = (page: Page) => {
	const size = page.viewportSize() ?? { width: 0, height: 0 };
	return { x: 0, y: 0, right: size.width, bottom: size.height };
};

for (const width of [320, 390, 1040])
	test(`at ${width} px the page does not move sideways`, async ({ page }) => {
		await open(page, width);
		expect(await sideways(page)).toBe(0);
	});

test("a menu of sixty options fits on the screen, with its header and its footer", async ({ page }) => {
	await open(page, 1040, 600);
	await page.getByRole("button", { name: "Largo" }).click();
	await settled(page.getByRole("menu"));
	await page.keyboard.press("End");
	const last = page.getByRole("menuitem", { name: "Opción 60" });
	await expect(last).toBeFocused();
	await inside(last, screen(page));
	await inside(page.getByText("Cabecera"), screen(page));
	await inside(page.getByText("Pie", { exact: true }), screen(page));
});

test("the context menu and its submenus fit on the screen", async ({ page }) => {
	await open(page, 1040, 600);
	await page.getByTestId("zone").click({ button: "right" });
	const menu = page.getByRole("menu", { name: "Zona" });
	await settled(menu);
	await expect(menu.getByRole("menuitem", { name: "Todas" })).toBeFocused();
	await page.keyboard.press("End");
	const end = menu.getByRole("menuitem", { name: "Opción 60" });
	await expect(end).toBeFocused();
	await inside(end, screen(page));
	await page.keyboard.press("Home");
	await page.keyboard.press("ArrowRight");
	const sub = page.getByRole("menu", { name: "Todas" });
	await settled(sub);
	await page.keyboard.press("End");
	const last = sub.getByRole("menuitem", { name: "Opción 60" });
	await expect(last).toBeFocused();
	await inside(last, screen(page));
});

test("an option with href goes to its address with Enter", async ({ page }) => {
	await open(page, 1040);
	await page.getByRole("button", { name: "Enlaces" }).focus();
	await page.keyboard.press("Enter");
	await expect(page.getByRole("menuitem", { name: "Ir a ajustes" })).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(page).toHaveURL(/#ajustes$/);
});

test("the tabs scroll inside, and the chosen one is seen whole", async ({ page }) => {
	await open(page, 320);
	const tabs = page.getByRole("tablist", { name: "Secciones" });
	const last = tabs.getByRole("tab", { name: "Seguridad" });
	await tabs.getByRole("tab", { name: "Resumen" }).focus();
	await page.keyboard.press("End");
	await expect(last).toHaveAttribute("aria-selected", "true");
	await inside(last, { ...screen(page), y: -1e4, bottom: 1e4 });
	expect(await sideways(page)).toBe(0);
	// With links, the current one is already in view when the page loads
	const link = page.getByRole("navigation", { name: "Índice" }).getByRole("link", { name: "Seguridad" });
	await inside(link, { ...screen(page), y: -1e4, bottom: 1e4 });
	expect(await page.evaluate(() => window.scrollX)).toBe(0);
});

/** The title of a step. Without a button, its state for screen readers goes before. */
const titleOf = (list: Locator, title: string) => list.getByText(new RegExp(`(^|: )${title}$`));

test("five steps on a phone: all the marks and only the text of the current one", async ({ page }) => {
	await open(page, 320);
	for (const [name, current] of [
		["Alta", "Dirección de envío"],
		["Alta con rayas", "Revisión"],
		["Compra", "Dirección de envío"],
	] as const) {
		const list = page.getByRole("list", { name, exact: true });
		const whole = await box(list);
		for (const title of ["Datos personales", "Dirección de envío", "Forma de pago", "Revisión"]) {
			const text = await box(titleOf(list, title).locator(".."));
			if (title === current) {
				expect(text.width).toBeGreaterThan(80);
				await inside(titleOf(list, title), whole);
			} else expect(text.width * text.height).toBeLessThanOrEqual(1);
		}
	}
	// The wide text of the current step does not cover the marks of the others
	const steps = page.getByRole("list", { name: "Compra" });
	await steps.getByRole("button", { name: "Datos personales" }).click();
	await expect(steps.getByRole("listitem").first()).toHaveAttribute("aria-current", "step");
	await steps.getByRole("button", { name: "Confirmación" }).click();
	await expect(steps.getByRole("listitem").last()).toHaveAttribute("aria-current", "step");
});

test("steps with room show all their texts, also in a parent that takes their width", async ({ page }) => {
	await open(page, 1040);
	const list = page.getByRole("list", { name: "Alta", exact: true });
	for (const title of ["Datos personales", "Confirmación"])
		expect((await box(titleOf(list, title))).width).toBeGreaterThan(40);
	const short = page.getByRole("list", { name: "Corto" });
	expect((await box(short)).width).toBeGreaterThan(200);
	expect((await box(titleOf(short, "Dos"))).width).toBeGreaterThan(10);
});

test("nine sections: they scroll inside the row and the button of the right stays", async ({ page }) => {
	await open(page, 1040);
	const last = page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "Ajustes" });
	await last.focus();
	await inside(last, screen(page));
	await inside(page.getByRole("button", { name: "Crear" }), screen(page));
	expect((await box(last)).height).toBeLessThan(48);
	expect(await sideways(page)).toBe(0);
});

test("on a phone, a section with subsections unfolds, and its page is in the list", async ({ page }) => {
	await open(page, 390);
	await page.getByRole("button", { name: "Abrir menú" }).first().click();
	const panel = page.getByRole("dialog");
	await settled(panel);
	await panel.getByRole("button", { name: "Proyectos" }).click();
	await expect(panel.getByRole("link", { name: "Activos" })).toBeVisible();
	await panel.getByRole("link", { name: "Ir a Proyectos" }).click();
	await expect(page).toHaveURL(/#proyectos$/);
	await expect(panel).toBeHidden();
});

for (const width of [390, 1040])
	test(`a long side navigation scrolls between its brand and its user, at ${width} px`, async ({
		page,
	}) => {
		await open(page, width);
		let nav = page.getByTestId("sidebar");
		if (width < 1024) {
			await nav.getByRole("button", { name: "Abrir menú" }).click();
			nav = page.getByRole("dialog");
			await settled(nav);
		}
		const last = nav.getByRole("link", { name: "Elemento 18" });
		await last.scrollIntoViewIfNeeded();
		const whole = await box(nav);
		await inside(last, whole);
		await inside(nav.getByText("Iter").filter({ visible: true }), whole);
		await inside(nav.getByText("Ana García"), whole);
		if (width < 1024) {
			await last.click();
			await expect(last).toBeHidden();
		}
	});

test("the command menu fits on a low screen, and leaves its space above on a tall one", async ({ page }) => {
	await open(page, 390, 400);
	await page.getByRole("button", { name: "Comandos" }).click();
	const panel = page.getByRole("dialog");
	await settled(panel);
	await inside(panel, { x: 16, y: 16, right: 374, bottom: 384 });
	await inside(panel.getByText("cerrar"), screen(page));
	await page.setViewportSize({ width: 1040, height: 900 });
	await expect.poll(async () => Math.round((await box(panel)).y)).toBe(160);
});

test("the arrows go on with the mouse still over the list", async ({ page }) => {
	await open(page, 1040);
	await page.getByRole("button", { name: "Comandos" }).click();
	const panel = page.getByRole("dialog");
	await settled(panel);
	const third = await box(panel.getByRole("option", { name: "Opción 3", exact: true }));
	await page.mouse.move(third.x + 40, third.y + 8);
	await page.mouse.move(third.x + 44, third.y + 10);
	const chosen = panel.getByRole("option", { selected: true });
	await expect(chosen).toHaveText("Opción 3");
	for (let i = 4; i <= 14; i++) {
		await page.keyboard.press("ArrowDown");
		await expect(chosen).toHaveText(`Opción ${i}`);
	}
});

test("each dot can be pressed in 24 px, without stepping on the next", async ({ page }) => {
	await open(page, 390);
	for (const name of ["Puntos", "Rayas"]) {
		const areas = await page
			.getByRole("group", { name })
			.getByRole("button")
			.evaluateAll((all) =>
				all.map((el) => {
					const { width, height, left } = getComputedStyle(el, "::before");
					const x = el.getBoundingClientRect().x + Number.parseFloat(left);
					return { x, width: Number.parseFloat(width), height: Number.parseFloat(height) };
				}),
			);
		for (const [i, area] of areas.entries()) {
			expect(area.width).toBeGreaterThanOrEqual(24);
			expect(area.height).toBeGreaterThanOrEqual(24);
			const next = areas[i + 1];
			if (next) expect(area.x + area.width).toBeLessThanOrEqual(next.x + 0.5);
		}
	}
	// The mark lands on the dot that is pressed
	const dots = page.getByRole("group", { name: "Puntos" });
	await dots.getByRole("button").nth(3).click();
	await expect
		.poll(async () => {
			const mark = await box(dots.locator("[data-mark]"));
			return Math.round(mark.x - (await box(dots.getByRole("button").nth(3))).x);
		})
		.toBe(0);
});

test("the arrow of a folder opens it without choosing it", async ({ page }) => {
	await open(page, 390);
	const folder = page.getByRole("row", { name: "src" });
	await folder.getByRole("button").click();
	await expect(page.getByRole("row", { name: "index.ts" })).toBeVisible();
	await expect(folder).toHaveAttribute("aria-selected", "false");
});

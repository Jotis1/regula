// The mobile menu in the three browsers: HeaderNav and SidebarNav have the same one, and nothing moves when it opens.
import type { Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, which: "header" | "sidebar" | "public", width = 390) => {
	await page.setViewportSize({ width, height: 700 });
	await page.goto(`/visual/mobile-menu-test/?which=${which}`);
	await hydrated(page.locator("astro-island"));
	// The letter changes the width of the brand when it arrives
	await page.evaluate(() => document.fonts.ready);
};
const menuOf = async (page: Page) => {
	await page.getByRole("button", { name: "Abrir menú" }).click();
	const menu = page.getByRole("dialog", { name: "Principal" });
	await settled(menu);
	return menu;
};
/** Where a thing is, to the pixel. */
const at = async (el: ReturnType<Page["locator"]>) => {
	const box = await el.boundingBox();
	if (!box) throw new Error("it is not on the page");
	return [box.x, box.y, box.width, box.height].map(Math.round);
};

for (const width of [320, 390])
	test(`at ${width} px the menu of the two components is the same`, async ({ page }) => {
		const seen: unknown[] = [];
		for (const which of ["header", "sidebar"] as const) {
			await open(page, which, width);
			const menu = await menuOf(page);
			// Off the X, whose colour changes under the mouse
			await page.mouse.move(0, 0);
			await expect
				.poll(() =>
					page.evaluate(
						() => document.getAnimations().filter((a) => a.playState === "running").length,
					),
				)
				.toBe(0);
			const rows = menu.locator("a, button");
			await expect(rows).toHaveCount(29); // the X, three sections, 24 reports and the footer
			seen.push(
				await rows.evaluateAll((els) =>
					els.map((el) => {
						const { x, y, width: w, height } = el.getBoundingClientRect();
						const { font, color, backgroundColor, padding } = getComputedStyle(el);
						return [
							el.textContent,
							[x, y, w, height].map(Math.round),
							font,
							color,
							backgroundColor,
							padding,
						];
					}),
				),
			);
			expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
				width,
			);
		}
		expect(seen[0]).toEqual(seen[1]);
	});

for (const which of ["header", "sidebar", "public"] as const)
	test(`${which}: the brand and the button do not move, and the page behind stays still`, async ({
		page,
	}) => {
		await open(page, which);
		const button = page.getByRole("button", { name: "Abrir menú" });
		const brand = page.getByText("Regula", { exact: true }).filter({ visible: true });
		const before = [await at(brand), await at(button)];
		const menu = await menuOf(page);
		const cross = menu.getByRole("button", { name: "Cerrar menú" });
		expect([await at(menu.getByText("Regula", { exact: true })), await at(cross)]).toEqual(before);
		// From the bar down, all the screen; the notice above stays in view
		const [x, y, w, h] = await at(menu);
		expect([x, w, (y ?? 0) + (h ?? 0)]).toEqual([0, 390, 700]);
		await page.mouse.move(200, 400);
		await page.mouse.wheel(0, 600);
		await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
		await cross.click();
		await expect(menu).toHaveCount(0);
		await expect(button).toBeFocused();
		expect([await at(brand), await at(button)]).toEqual(before);
	});

test("the current page is in view, the focus stays inside and Escape gives it back", async ({ page }) => {
	await open(page, "header");
	const menu = await menuOf(page);
	const current = menu.getByRole("link", { name: "Informe 24" });
	await expect(current).toHaveAttribute("aria-current", "page");
	await expect(current).toBeInViewport({ ratio: 1 });
	for (let i = 0; i < 32; i++) {
		await page.keyboard.press("Tab");
		expect(await menu.evaluate((d) => d.contains(document.activeElement)), `Tab ${i + 1}`).toBe(true);
	}
	await page.keyboard.press("Escape");
	await expect(menu).toHaveCount(0);
	await expect(page.getByRole("button", { name: "Abrir menú" })).toBeFocused();
});

test("choosing a link goes to its page and closes the menu", async ({ page }) => {
	await open(page, "sidebar");
	const menu = await menuOf(page);
	await menu.getByRole("link", { name: "Soporte" }).click();
	await expect(page).toHaveURL(/#soporte$/);
	await expect(menu).toHaveCount(0);
});

test("on a public site, the panel unfolds in the menu and the actions go at the bottom", async ({ page }) => {
	await open(page, "public", 320);
	const menu = await menuOf(page);
	await expect(menu.getByRole("link", { name: "Blog" })).toBeHidden();
	await menu.getByRole("button", { name: "Recursos" }).click();
	await expect(menu.getByRole("link", { name: "Blog" })).toBeVisible();
	// The name is in the row: the title of the column does not repeat it
	await expect(menu.getByRole("heading", { name: "Recursos", includeHidden: true })).toBeHidden();
	await expect(menu.getByText("Novedad")).toBeVisible();
	await expect(menu.getByRole("link", { name: "Ver todo" })).toBeVisible();
	// The extra section is under the others, open
	await expect(menu.getByRole("link", { name: "Perfil" })).toHaveAttribute("aria-current", "page");
	const [, price] = await at(menu.getByRole("button", { name: "Precios" }));
	const [, settings] = await at(menu.getByRole("button", { name: "Ajustes" }));
	expect(settings).toBeGreaterThan(price ?? 0);
	const [, , wide] = await at(menu.getByRole("button", { name: "Empezar" }));
	expect(wide).toBe(320 - 32);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test("what a panel unfolds looks like what a normal section does", async ({ page }) => {
	await open(page, "public");
	const menu = await menuOf(page);
	await menu.getByRole("button", { name: "Recursos" }).click();
	await menu.getByRole("button", { name: "Precios" }).click();
	const look = async (name: string) => {
		const row = menu.getByRole("link", { name, exact: true });
		await settled(row);
		const read = () =>
			row.evaluate((a) => {
				const { font, color, backgroundColor, padding, borderRadius, gap } = getComputedStyle(a);
				const box = a.getBoundingClientRect();
				const icon = a.querySelector("svg");
				const at = icon?.getBoundingClientRect();
				return {
					style: [font, color, backgroundColor, padding, borderRadius, gap],
					box: [box.x, box.width, box.height].map(Math.round),
					icon: icon && at && [getComputedStyle(icon).color, at.x, at.width, at.height],
				};
			});
		await page.mouse.move(0, 0);
		await settled(menu);
		const still = await read();
		await row.hover();
		await expect.poll(async () => (await read()).style[2]).not.toBe(still.style[2]);
		await row.evaluate((a) => Promise.all(a.getAnimations().map((x) => x.finished)));
		return { still, over: await read() };
	};
	const withIcon = await look("Planes");
	expect(await look("Blog")).toEqual(withIcon);
	expect(await look("Vídeos")).toEqual(withIcon);
	expect(await look("Prensa")).toEqual(await look("Dudas"));
	await expect(menu.getByText("Ideas y guías")).toBeHidden();
});

test("the window grows with the menu open: the menu goes, and the page scrolls again", async ({ page }) => {
	await open(page, "header");
	const menu = await menuOf(page);
	await page.setViewportSize({ width: 1200, height: 700 });
	await expect(menu).toHaveCount(0);
	await expect(page.getByRole("link", { name: "Documentos" })).toBeVisible();
	await page.mouse.move(600, 400);
	await page.mouse.wheel(0, 300);
	await expect.poll(() => page.evaluate(() => window.scrollY)).toBeGreaterThan(0);
});

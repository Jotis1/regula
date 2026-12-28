// A component of a whole page in its interactive example, and any example over the whole window, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, test } from "../fixtures";

const open = async (page: Page, slug: string, width = 1440) => {
	await page.setViewportSize({ width, height: 900 });
	await page.goto(`/components/${slug}/`);
	const pg = page.locator("[data-playground]");
	// The page scrolls smoothly: a click or an open list would meet it while it moves
	await pg.evaluate((e) => e.scrollIntoView({ block: "start", behavior: "instant" }));
	// The component of the page arrives after the island
	await expect.poll(() => pg.evaluate((e) => window.islandReady(e))).toBe(true);
	return pg;
};

test("HeaderNav is seen as on a desktop, and says that it is smaller than it is", async ({ page }) => {
	const pg = await open(page, "header-nav");
	const canvas = pg.locator("[data-playground-preview]");
	await expect(canvas.getByRole("link", { name: "Tareas" })).toBeVisible();
	await expect(pg.locator("[data-playground-scale]")).toHaveText(/^Lo ves al \d\d %\. Amplíalo/);
	// The phone fits: it is seen at its size and there is no notice
	await pg.getByRole("button", { name: "Móvil" }).click();
	await expect(canvas.getByRole("link", { name: "Tareas" })).toBeHidden();
	await expect(pg.locator("[data-playground-scale]")).toHaveText("");
	expect((await canvas.locator("[data-playground-stage]").boundingBox())?.width).toBe(390);
});

test("on a phone it starts with the version for phones", async ({ page }) => {
	const pg = await open(page, "header-nav", 390);
	await expect(pg.getByRole("button", { name: "Móvil" })).toHaveAttribute("aria-pressed", "true");
	await expect(pg.locator("[data-playground-scale]")).toHaveText("");
	await pg.getByRole("button", { name: "Escritorio" }).click();
	await expect(pg.locator("[data-playground-scale]")).toHaveText(/tu pantalla es más estrecha/);
	expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(390);
});

test("an open menu is seen whole", async ({ page }) => {
	const pg = await open(page, "header-nav");
	await pg.locator("[data-playground-shortcuts] button").click();
	await page.getByRole("option", { name: "Con tarjeta destacada" }).click();
	const canvas = pg.locator("[data-playground-preview]");
	await expect(canvas.getByText("Presupuestos").first()).toBeVisible();
	expect(await canvas.evaluate((e) => e.scrollHeight - e.clientHeight)).toBe(0);
});

test("it takes the window at its real size, and Escape brings it back with its changes", async ({ page }) => {
	const pg = await open(page, "header-nav");
	await pg.locator('[data-prop="type"] button[aria-haspopup=listbox]').click();
	await page.getByRole("option", { name: "underline" }).click();
	const height = await page.evaluate(() => document.documentElement.scrollHeight);
	const button = pg.getByRole("button", { name: "Ampliar" });
	await button.click();
	const dialog = page.getByRole("dialog", { name: "Ejemplo de HeaderNav ampliado" });
	await expect.poll(async () => (await dialog.boundingBox())?.width).toBe(1440);
	// Its real width needs the place of the controls too
	const notice = pg.locator("[data-playground-scale]");
	await expect(notice).toContainText("Oculta los controles");
	await pg.getByRole("button", { name: "Ocultar controles" }).click();
	await expect(notice).toHaveText("");
	await expect(pg.locator("[data-playground-controls]")).toBeHidden();
	expect(await pg.evaluate((e) => e.scrollWidth - e.clientWidth)).toBe(0);
	await pg.getByRole("button", { name: "Mostrar controles" }).click();
	await expect(pg.locator("[data-playground-controls]")).toBeVisible();
	// The rest of the page cannot be reached
	await expect(page.locator("header[inert], [inert] header").first()).toBeAttached();
	// A menu of the component closes first, and the example stays
	await pg.locator("[data-playground-preview]").getByRole("button", { name: "Cuenta" }).click();
	const item = page.getByRole("menuitem", { name: "Perfil" });
	await expect(item).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(item).toBeHidden();
	await expect(dialog).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(dialog).toHaveCount(0);
	await expect(button).toBeFocused();
	await expect(page.locator("[inert] header, header[inert]")).toHaveCount(0);
	await expect(pg.locator('[data-prop="type"] button[aria-haspopup=listbox]')).toContainText("underline");
	expect(await page.evaluate(() => document.documentElement.scrollHeight)).toBe(height);
});

test("over the window, a field does not stretch and is in the middle", async ({ page }) => {
	const pg = await open(page, "input");
	await pg.getByRole("button", { name: "Ampliar" }).click();
	const canvas = pg.locator("[data-playground-preview]");
	const field = canvas.locator(":scope > div");
	await expect.poll(async () => (await field.boundingBox())?.width).toBe(480);
	const [out, box] = [await canvas.boundingBox(), await field.boundingBox()];
	if (!out || !box) throw new Error("no box");
	expect(Math.abs(box.x + box.width / 2 - out.x - out.width / 2)).toBeLessThan(1);
	expect(Math.abs(box.y + box.height / 2 - out.y - out.height / 2)).toBeLessThan(1);
	await page.setViewportSize({ width: 390, height: 844 });
	await expect(pg.getByRole("button", { name: "Ocultar controles" })).toBeHidden();
	await expect(pg.locator("[data-playground-controls]")).toBeVisible();
});

test("a list of the controls opens over the example that takes the window", async ({ page }) => {
	const pg = await open(page, "button");
	await pg.getByRole("button", { name: "Ampliar" }).click();
	await expect(page.getByRole("dialog", { name: "Ejemplo de Button ampliado" })).toBeVisible();
	await pg.locator('[data-prop="hierarchy"] button[aria-haspopup=listbox]').click();
	await page.getByRole("option", { name: "secondary" }).click();
	await expect(pg.locator('[data-prop="hierarchy"]')).toContainText("Cambiado");
});

test("it grows from its place in 300 ms at most, and at once with reduced motion", async ({ page }) => {
	const pg = await open(page, "button");
	const longest = () =>
		pg.evaluate((e) =>
			Math.max(0, ...e.getAnimations().map((a) => Number(a.effect?.getComputedTiming().endTime))),
		);
	// In the same task: the animation would end while the test asks for it
	const press = (name: string) =>
		pg.evaluate((e, text) => {
			const button = [...e.querySelectorAll("button")].find((b) => b.textContent === text);
			button?.click();
			return Math.max(
				0,
				...e.getAnimations().map((a) => Number(a.effect?.getComputedTiming().endTime)),
			);
		}, name);
	for (const name of ["Ampliar", "Reducir"]) {
		const ms = await press(name);
		expect(ms).toBeGreaterThan(0);
		expect(ms).toBeLessThanOrEqual(300);
		await expect.poll(longest).toBe(0);
	}
	await expect(page.getByRole("dialog")).toHaveCount(0);
	// Closed before it has opened
	await press("Ampliar");
	await press("Reducir");
	await expect(page.getByRole("dialog")).toHaveCount(0);
	await page.emulateMedia({ reducedMotion: "reduce" });
	expect(await press("Ampliar")).toBe(0);
	await expect(page.getByRole("dialog")).toBeVisible();
	expect(await press("Reducir")).toBe(0);
	await expect(page.getByRole("dialog")).toHaveCount(0);
});

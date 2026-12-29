// Notices with long texts and the queue over a modal, in the three browsers.
import type { Page } from "@playwright/test";
import { expect, hydrated, settled, test } from "../fixtures";

const open = async (page: Page, width: number, height = 640) => {
	await page.setViewportSize({ width, height });
	await page.goto("/visual/notices-test/");
	await hydrated(page.locator("astro-island"));
	await page.evaluate(() => document.fonts.ready);
	return page.getByRole("region", { name: "Avisos" });
};

test("a long label stays inside the ring", async ({ page }) => {
	await open(page, 390);
	const over = await page.locator("[data-case=circle] [role=progressbar]").evaluate((ring) => {
		const box = ring.getBoundingClientRect();
		const [cx, cy, inner] = [box.x + box.width / 2, box.y + box.height / 2, box.width / 2 - 16];
		const range = document.createRange();
		range.selectNodeContents(ring);
		return Math.max(
			...[...range.getClientRects()]
				.filter((r) => r.width < box.width * 0.71)
				.flatMap((r) => [
					Math.hypot(r.left - cx, r.top - cy) - inner,
					Math.hypot(r.right - cx, r.top - cy) - inner,
				]),
		);
	});
	// The corner of a line box is empty: its letters start lower
	expect(over).toBeLessThan(4);
});

test("a notice over a modal: it can be seen, read and closed, and the modal stays", async ({ page }) => {
	const region = await open(page, 1040);
	await page.getByRole("button", { name: "Abrir modal" }).click();
	const modal = page.getByRole("dialog", { name: "Un modal" });
	await settled(modal);
	await modal.getByRole("button", { name: "Guardar" }).click();
	const notice = region.getByRole("status");
	await expect(notice).toContainText("Guardado");
	expect(await region.evaluate((r) => !!r.closest("[inert], [aria-hidden=true]"))).toBe(false);
	await settled(notice);
	// `click` fails if something covers it
	await region.getByRole("button", { name: "Descartar" }).click();
	await expect(notice).toHaveCount(0);
	await expect(modal).toBeVisible();
	await page.keyboard.press("Escape");
	await expect(modal).toHaveCount(0);
});

for (const width of [320, 390, 1280])
	test(`at ${width} px a notice leaves the buttons and the X of an open panel in sight`, async ({
		page,
	}) => {
		const region = await open(page, width);
		// One from before the panel, and one with it open
		await page.getByRole("button", { name: "Lanzar", exact: true }).click();
		await page.getByRole("button", { name: "Abrir panel" }).focus();
		await page.keyboard.press("Enter");
		const panel = page.getByRole("dialog", { name: "Un panel" });
		await settled(panel);
		const save = panel.getByRole("button", { name: "Guardar cambios" });
		// `click` fails if something covers it
		await save.click();
		await expect(region.getByRole("status")).toHaveCount(2);
		await settled(region);
		const top = async (what: typeof save) => (await what.boundingBox())?.y ?? 0;
		const cancel = panel.getByRole("button", { name: "Cancelar" });
		const over = async () => {
			const last = await region.getByRole("status").last().boundingBox();
			const buttons = Math.min(await top(save), await top(cancel));
			return (last?.y ?? 0) + (last?.height ?? 0) - buttons;
		};
		// It goes up with a transition
		await expect.poll(over).toBeLessThanOrEqual(0);
		await cancel.click();
		await expect(panel).toHaveCount(0);
		// And back to the corner
		await expect
			.poll(() => region.evaluate((r) => window.innerHeight - r.getBoundingClientRect().bottom))
			.toBe(0);
	});

test("closing with the keyboard: the focus goes to the next notice, and then back", async ({ page }) => {
	const region = await open(page, 1040);
	const launch = page.getByRole("button", { name: "Lanzar", exact: true });
	await launch.focus();
	for (let i = 0; i < 3; i++) await page.keyboard.press("Enter");
	const close = (n: number) =>
		region
			.getByRole("status")
			.filter({ hasText: `Aviso ${n}` })
			.getByRole("button", { name: "Descartar" });
	await close(2).focus();
	await page.keyboard.press("Enter");
	await expect(close(3)).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(close(1)).toBeFocused();
	await page.keyboard.press("Enter");
	await expect(launch).toBeFocused();
	await expect(region.getByRole("status")).toHaveCount(0);
});

test("a pile taller than the screen: the newest in view, and the first one can be reached", async ({
	page,
}) => {
	const region = await open(page, 390, 560);
	// With the keyboard: the pile covers the button
	await page.getByRole("button", { name: "Lanzar largo" }).focus();
	for (let i = 0; i < 5; i++) await page.keyboard.press("Enter");
	const notices = region.getByRole("alert");
	await expect(notices).toHaveCount(5);
	await settled(notices.last());
	const edges = (el: Element) => [
		el.getBoundingClientRect().top,
		innerHeight - el.getBoundingClientRect().bottom,
	];
	for (const edge of await notices.last().evaluate(edges)) expect(edge).toBeGreaterThanOrEqual(0);
	expect((await notices.first().evaluate(edges))[0]).toBeLessThan(0);
	const box = await notices.last().boundingBox();
	if (!box) throw new Error("no notice");
	await page.mouse.move(box.x + 20, box.y + 20);
	await page.mouse.wheel(0, -5000);
	await expect.poll(async () => (await notices.first().evaluate(edges))[0]).toBeGreaterThanOrEqual(0);
});

test("an upload: the same notice advances, waits, and goes when it ends", async ({ page }) => {
	const region = await open(page, 1040);
	await page.getByRole("button", { name: "Subir" }).click();
	const notice = region.getByRole("status");
	await expect(notice.getByRole("progressbar")).toHaveAttribute("aria-valuenow", "10");
	await notice.evaluate((n) => n.setAttribute("data-same", ""));
	await page.getByRole("button", { name: "Acabar" }).click();
	await expect(notice).toContainText("Subido");
	await expect(region.locator("[data-same]")).toContainText("Subido");
	// Away from it: the mouse over a notice stops its time
	await page.mouse.move(1, 1);
	await expect(notice).toHaveCount(0);
});

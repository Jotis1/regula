// Where things end up on the screen, which jsdom cannot measure: what the review of the captures of 0.27.0 found.
import type { Locator } from "@playwright/test";
import { expect, hydrated, test } from "../fixtures";

const boxOf = async (l: Locator) => {
	const b = await l.boundingBox();
	if (!b) throw new Error("it is not seen");
	return b;
};
const middle = (b: { y: number; height: number }) => b.y + b.height / 2;

test("ActivityFeed: the dot of what is unread is level with the name, in the first one and in the rest", async ({
	page,
}) => {
	await page.goto("/visual/activity-feed/");
	const list = page.getByRole("list").first();
	for (const name of ["Regula", "Iter"]) {
		const item = list.getByRole("listitem").filter({ hasText: name }).first();
		const dot = await boxOf(item.getByText("Sin leer").locator(".."));
		expect(
			Math.abs(middle(dot) - middle(await boxOf(item.getByText(name, { exact: true })))),
		).toBeLessThan(3);
	}
});

test("FilterPanel: its foot reaches the bottom of the Slideout and leaves the border in sight", async ({
	page,
}) => {
	await page.goto("/visual/filter-panel/");
	const panel = await boxOf(page.getByRole("dialog").last());
	const foot = await boxOf(page.getByRole("button", { name: "Aplicar filtros" }).last().locator("../.."));
	expect(Math.abs(foot.y + foot.height - (panel.y + panel.height))).toBeLessThanOrEqual(1);
	expect(foot.x).toBeCloseTo(panel.x + 1, 0);
});

test("Modal: a horizontal one with lines has its buttons at the right", async ({ page }) => {
	await page.goto("/visual/modal-form02/");
	const field = await boxOf(page.getByRole("textbox", { name: "Nombre" }).locator(".."));
	const save = await boxOf(page.getByRole("button", { name: "Añadir negocio" }));
	expect(Math.abs(save.x + save.width - (field.x + field.width))).toBeLessThanOrEqual(1);
});

test("EmptyState: the people around are whole and do not touch each other", async ({ page }) => {
	await page.goto("/visual/empty-state/");
	const { cut, touching, count } = await page.evaluate(() => {
		const title = [...document.querySelectorAll("*")].find(
			(el) => !el.children.length && el.textContent === "Sin usuarios",
		);
		let root = title?.parentElement as HTMLElement;
		while (!root.textContent?.includes("OR")) root = root.parentElement as HTMLElement;
		const all = ["PB", "LS", "OR", "DW", "KL", "ZB", "CW", "NC", "DG", "AM"].map((text) => {
			const leaf = [...root.querySelectorAll("*")].find(
				(el) => !el.children.length && el.textContent === text,
			);
			let el = leaf as HTMLElement;
			while (el.getBoundingClientRect().width < 30) el = el.parentElement as HTMLElement;
			return el;
		});
		const circle = (el: HTMLElement) => {
			const r = el.getBoundingClientRect();
			return { x: r.x + r.width / 2, y: r.y + r.height / 2, r: r.width / 2 };
		};
		const clips = (el: HTMLElement) => {
			for (let up = el.parentElement; up; up = up.parentElement)
				if (getComputedStyle(up).overflow !== "visible") return up.getBoundingClientRect();
			return document.body.getBoundingClientRect();
		};
		return {
			count: all.length,
			cut: all.filter((el) => {
				const [r, box] = [el.getBoundingClientRect(), clips(el)];
				return r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom;
			}).length,
			touching: all.filter((a, i) =>
				all.slice(i + 1).some((b) => {
					const [p, q] = [circle(a), circle(b)];
					return Math.hypot(p.x - q.x, p.y - q.y) < p.r + q.r;
				}),
			).length,
		};
	});
	expect({ count, cut, touching }).toEqual({ count: 10, cut: 0, touching: 0 });
});

for (const theme of ["light", "dark"])
	test(`the row where the person is has its own background in CommandMenu and Dropdown, in ${theme}`, async ({
		page,
	}) => {
		// Without transitions, the colour is the final one from the first frame
		await page.emulateMedia({ reducedMotion: "reduce" });
		const paint = (l: Locator) => l.evaluate((el) => getComputedStyle(el).backgroundColor);
		await page.goto(`/visual/command-menu/?theme=${theme}`);
		const panel = page.getByRole("dialog");
		expect(await paint(panel.locator('[aria-selected="true"]'))).not.toBe(await paint(panel));

		await page.goto(`/visual/dropdown/?theme=${theme}`);
		await hydrated(page.locator("astro-island").first());
		// The last one starts closed; the others are previews, open in their place
		await page
			.getByRole("button", { name: /Arthur Dent/ })
			.last()
			.press("Enter");
		await page.keyboard.press("ArrowDown");
		const row = page.getByRole("dialog").getByRole("menu").locator("[data-focused]");
		await expect(row).toBeVisible();
		const menu = await row.evaluate((el) => {
			let up = el.parentElement;
			while (up && getComputedStyle(up).backgroundColor === "rgba(0, 0, 0, 0)") up = up.parentElement;
			return getComputedStyle(up as Element).backgroundColor;
		});
		await expect.poll(() => paint(row)).not.toBe("rgba(0, 0, 0, 0)");
		expect(await paint(row)).not.toBe(menu);
	});

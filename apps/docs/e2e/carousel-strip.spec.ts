// Carousel with `variant="strip"` at 390 px and with JavaScript disabled: the page is rendered only on the server, the
// first slide shows whole and the second one in part, the row scrolls and there are no arrows.
import { expect, test } from "./fixtures";

test.use({ javaScriptEnabled: false, viewport: { width: 390, height: 800 } });

test("sin JavaScript, la tira enseña la primera entera y asoma la segunda, se desplaza y no tiene flechas", async ({
	page,
}) => {
	await page.goto("/visual/carousel-strip/");
	const list = page.getByRole("list", { name: "Novedades" });
	await expect(list.getByRole("listitem")).toHaveCount(6);
	await expect(page.getByRole("button")).toHaveCount(0);

	const first = await list.getByRole("listitem").nth(0).boundingBox();
	const second = await list.getByRole("listitem").nth(1).boundingBox();
	const box = await list.boundingBox();
	if (!first || !second || !box) throw new Error("sin caja");
	// The first one fits whole; the second one starts inside the list but does not fit: it peeks out
	expect(first.x).toBeGreaterThanOrEqual(box.x);
	expect(first.x + first.width).toBeLessThanOrEqual(box.x + box.width);
	expect(second.x).toBeLessThan(box.x + box.width - 8);
	expect(second.x + second.width).toBeGreaterThan(box.x + box.width);

	// It scrolls and stops at a slide
	const before = await list.evaluate((el) => el.scrollLeft);
	expect(before).toBe(0);
	await list.evaluate((el) => el.scrollBy({ left: 200, behavior: "instant" }));
	await expect.poll(() => list.evaluate((el) => el.scrollLeft)).toBeGreaterThan(0);
	// Snap: 200 px is past half of the slide (156), so it stays on the second one, aligned with the edge
	await expect
		.poll(async () => {
			const x = await list
				.getByRole("listitem")
				.nth(1)
				.evaluate((el) => el.getBoundingClientRect().left);
			const left = await list.evaluate((el) => el.getBoundingClientRect().left);
			return Math.round(x - left);
		})
		.toBe(0);
});

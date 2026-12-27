// Moving the rows of a tree needs a real browser: jsdom has no layout to drop on.
import { expect, hydrated, test } from "./fixtures";

test("a row moves with the keyboard, and pressing its handle does not check it", async ({ page }) => {
	await page.goto("/visual/tree-view/");
	await hydrated(page.locator("astro-island").first());
	const tree = page.getByRole("treegrid", { name: "Equipo con casillas" });
	const file = tree.getByRole("row", { name: /recursos/ });
	const handle = file.getByRole("button", { name: /Mover/ });
	const place = async () =>
		(await tree.getByRole("row").allTextContents()).findIndex((n) => n.includes("recursos"));
	const before = await place();

	// The handle is there from the start, and the code that drags arrives and settles a moment later
	await expect(file).toHaveAttribute("data-allows-dragging", "true");
	await page.waitForLoadState("networkidle");
	await handle.click();
	await expect(file.getByRole("checkbox")).toBeChecked();

	await handle.focus();
	await page.keyboard.press("Enter");
	// The focus goes to a place where it can be dropped, and the arrows go through the others
	const focused = () => page.evaluate(() => document.activeElement?.getAttribute("aria-label") ?? "");
	await expect.poll(focused).not.toMatch(/^Mover/);
	await expect(async () => {
		await page.keyboard.press("ArrowDown");
		expect(await focused()).toMatch(/(before|antes de) Brief/);
	}).toPass({ intervals: [50] });
	await page.keyboard.press("Enter");
	await expect.poll(place).not.toBe(before);
});

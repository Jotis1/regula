// Slideout with `side="bottom"` at 390 px: the sheet takes the width of the screen against the bottom with the focus
// inside, Escape closes it and the focus goes back to the button that opened it.
import { expect, test } from "./fixtures";

test.use({ viewport: { width: 390, height: 780 } });

test("la hoja inferior ocupa el ancho, pegada abajo y con el foco dentro; Escape la cierra y el foco vuelve", async ({
	page,
}) => {
	await page.goto("/visual/slideout-bottom/");
	const opener = page.getByRole("button", { name: "Ver detalle" });
	// Really hydrated: without the React props attached to the button, pressing it opens nothing
	await page.waitForFunction(() => {
		const button = [...document.querySelectorAll("button")].find((b) => b.textContent === "Ver detalle");
		return !!button && window.islandReady(button);
	});
	await opener.click();

	const sheet = page.getByRole("dialog", { name: "Alquiler" });
	await expect(sheet).toBeVisible();
	// The entrance is a 250 ms transition: it is measured when it has finished
	await expect
		.poll(async () => {
			const box = await sheet.boundingBox();
			return box ? Math.round(box.y + box.height) : null;
		})
		.toBe(780);
	const box = await sheet.boundingBox();
	expect(Math.round(box?.x ?? -1)).toBe(0);
	expect(Math.round(box?.width ?? 0)).toBe(390);
	expect(box?.height ?? 0).toBeLessThanOrEqual(780 * 0.85 + 1);
	await expect(sheet.locator("[aria-hidden=true]").first()).toBeAttached();
	expect(await sheet.evaluate((el) => el.contains(document.activeElement))).toBe(true);

	await page.keyboard.press("Escape");
	await expect(sheet).toBeHidden();
	await expect(opener).toBeFocused();
});
